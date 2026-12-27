// SMART WALL · ALARMAS (hora fija, una vez o todos los días) con posponer
// Se evalúan solo en el iPad del muro; el control remoto las ve y edita por sync.

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  var STORAGE_KEY = 'smartwall_alarms';
  var MAX_ALARMS = 8;
  var SNOOZE_MS = 5 * 60 * 1000;
  var LATE_WINDOW_MS = 2 * 60 * 1000;     // tolerancia si iOS durmió la página
  var AUTO_DISMISS_MS = 10 * 60 * 1000;

  var isRemoteGetter = function() { return false; };
  var publishStateCb = function() {};
  var sendCommandCb = function() {};

  // [{ id, h, m, label, repeat: 'daily'|'once', on, last, snoozeAt }]
  var alarms = [];
  var ring = null;               // { id, label, time }
  var checkInterval = null;
  var autoDismissTimeout = null;

  var modal = null;
  var elList = null;
  var inH = null;
  var inM = null;
  var inLabel = null;
  var btnRepeat = null;
  var repeatMode = 'daily';
  var btnOpen = null;
  var btnOpenRemote = null;
  var overlay = null;
  var elRingTitle = null;
  var elRingTime = null;

  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function hhmm(h, m) { return pad2(h) + ':' + pad2(m); }
  function newId() { return 'a' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36); }

  function save() {
    if (isRemoteGetter()) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(alarms)); } catch (e) {}
  }

  function find(id) {
    for (var i = 0; i < alarms.length; i++) if (alarms[i].id === id) return alarms[i];
    return null;
  }

  function sorted() {
    return alarms.slice().sort(function(a, b) { return (a.h * 60 + a.m) - (b.h * 60 + b.m); });
  }

  function dateKey(d) {
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  function nextAlarmText() {
    var now = new Date();
    var nowMin = now.getHours() * 60 + now.getMinutes();
    var best = null;
    var bestDelta = 99999;
    for (var i = 0; i < alarms.length; i++) {
      var a = alarms[i];
      if (!a.on) continue;
      var delta = a.h * 60 + a.m - nowMin;
      if (delta < 0) delta += 1440;
      if (delta < bestDelta) { bestDelta = delta; best = a; }
    }
    return best ? hhmm(best.h, best.m) : '';
  }

  function makeBtn(cls, text, label, handler) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.textContent = text;
    b.setAttribute('aria-label', label);
    b.addEventListener('click', handler);
    return b;
  }

  function renderUI() {
    var nxt = nextAlarmText();
    var label = nxt ? '⏰ ' + nxt : '⏰ Alarma';
    if (btnOpen) btnOpen.textContent = label;
    if (btnOpenRemote) btnOpenRemote.textContent = label;

    if (elList) {
      while (elList.firstChild) elList.removeChild(elList.firstChild);
      var list = sorted();
      if (list.length === 0) {
        var empty = document.createElement('div');
        empty.className = 'alarm-empty';
        empty.textContent = 'Sin alarmas. Agrega una abajo.';
        elList.appendChild(empty);
      }
      for (var i = 0; i < list.length; i++) {
        (function(a) {
          var row = document.createElement('div');
          row.className = 'timer-list-row alarm-row' + (a.on ? '' : ' off');
          var time = document.createElement('span');
          time.className = 'timer-list-time';
          time.textContent = hhmm(a.h, a.m);
          var name = document.createElement('span');
          name.className = 'timer-list-name';
          name.textContent = (a.label ? a.label + ' · ' : '') + (a.repeat === 'daily' ? 'Todos los días' : 'Una vez');
          row.appendChild(time);
          row.appendChild(name);
          row.appendChild(makeBtn('timer-ctrl-btn alarm-toggle' + (a.on ? ' on' : ''), a.on ? 'ON' : 'OFF',
            a.on ? 'Desactivar alarma' : 'Activar alarma', function() { toggle(a.id); }));
          row.appendChild(makeBtn('timer-ctrl-btn stop', '✕', 'Eliminar alarma', function() { remove(a.id); }));
          elList.appendChild(row);
        })(list[i]);
      }
    }

    if (overlay) {
      overlay.style.display = ring ? 'flex' : 'none';
      if (ring) {
        if (elRingTitle) elRingTitle.textContent = ring.label || 'Alarma';
        if (elRingTime) elRingTime.textContent = ring.time || '';
      }
    }
  }

  function clearAutoDismiss() {
    if (autoDismissTimeout) {
      clearTimeout(autoDismissTimeout);
      autoDismissTimeout = null;
    }
  }

  function fire(a) {
    ring = { id: a.id, label: a.label, time: hhmm(a.h, a.m) };
    if (SmartWall.Ringer) SmartWall.Ringer.start('alarm');
    clearAutoDismiss();
    autoDismissTimeout = setTimeout(function() { stop(); }, AUTO_DISMISS_MS);
    renderUI();
    publishStateCb();
  }

  function check() {
    if (isRemoteGetter() || alarms.length === 0) return;
    var nowMs = Date.now();
    var now = new Date(nowMs);
    var changed = false;
    var toFire = null;

    for (var i = 0; i < alarms.length; i++) {
      var a = alarms[i];
      if (a.snoozeAt) {
        if (nowMs >= a.snoozeAt) {
          a.snoozeAt = 0;
          changed = true;
          toFire = a;
        }
        continue;
      }
      if (!a.on) continue;
      var target = new Date(now.getFullYear(), now.getMonth(), now.getDate(), a.h, a.m, 0, 0).getTime();
      var diff = nowMs - target;
      var key = dateKey(now) + ' ' + hhmm(a.h, a.m);
      if (diff >= 0 && diff < LATE_WINDOW_MS && a.last !== key) {
        a.last = key;
        if (a.repeat === 'once') a.on = false;
        changed = true;
        toFire = a;
      }
    }

    if (changed) save();
    if (toFire) fire(toFire);
    else if (changed) renderUI();
  }

  function add(h, m, label, repeat) {
    h = Math.max(0, Math.min(23, parseInt(h, 10) || 0));
    m = Math.max(0, Math.min(59, parseInt(m, 10) || 0));
    if (isRemoteGetter()) {
      sendCommandCb({ type: 'cmd', action: 'alarm_add', h: h, m: m, label: label || '', repeat: repeat || 'daily' });
      return;
    }
    if (alarms.length >= MAX_ALARMS) return;
    alarms.push({
      id: newId(), h: h, m: m,
      label: String(label || '').trim().slice(0, 28),
      repeat: repeat === 'once' ? 'once' : 'daily',
      on: true, last: '', snoozeAt: 0
    });
    save();
    renderUI();
    publishStateCb();
    check();
  }

  function toggle(id) {
    if (isRemoteGetter()) {
      sendCommandCb({ type: 'cmd', action: 'alarm_toggle', id: id });
      return;
    }
    var a = find(id);
    if (!a) return;
    a.on = !a.on;
    a.last = '';
    a.snoozeAt = 0;
    save();
    renderUI();
    publishStateCb();
  }

  function remove(id) {
    if (isRemoteGetter()) {
      sendCommandCb({ type: 'cmd', action: 'alarm_del', id: id });
      return;
    }
    for (var i = 0; i < alarms.length; i++) {
      if (alarms[i].id === id) { alarms.splice(i, 1); break; }
    }
    save();
    renderUI();
    publishStateCb();
  }

  function stop() {
    if (isRemoteGetter()) {
      sendCommandCb({ type: 'cmd', action: 'alarm_stop' });
      return;
    }
    if (!ring) return;
    ring = null;
    clearAutoDismiss();
    if (SmartWall.Ringer) SmartWall.Ringer.stop('alarm');
    renderUI();
    publishStateCb();
  }

  function snooze() {
    if (isRemoteGetter()) {
      sendCommandCb({ type: 'cmd', action: 'alarm_snooze' });
      return;
    }
    if (!ring) return;
    var a = find(ring.id);
    if (a) {
      var now = new Date();
      a.last = dateKey(now) + ' ' + hhmm(a.h, a.m);
      a.snoozeAt = Date.now() + SNOOZE_MS;
      save();
    }
    stop();
  }

  function getSyncState() {
    var list = [];
    for (var i = 0; i < alarms.length; i++) {
      var a = alarms[i];
      list.push({ id: a.id, h: a.h, m: a.m, lbl: a.label, rep: a.repeat, on: a.on });
    }
    return { list: list, ring: ring };
  }

  function applyRemoteState(s) {
    if (!s) return;
    var list = [];
    var src = Array.isArray(s.list) ? s.list : [];
    for (var i = 0; i < src.length && i < MAX_ALARMS; i++) {
      var r = src[i] || {};
      list.push({
        id: String(r.id || ('r' + i)),
        h: Math.max(0, Math.min(23, r.h | 0)),
        m: Math.max(0, Math.min(59, r.m | 0)),
        label: r.lbl || '',
        repeat: r.rep === 'once' ? 'once' : 'daily',
        on: !!r.on, last: '', snoozeAt: 0
      });
    }
    alarms = list;
    ring = s.ring && typeof s.ring === 'object' ? s.ring : null;
    renderUI();
  }

  function stepNum(el, delta, min, max) {
    if (!el) return;
    var cur = parseInt(el.value, 10);
    if (isNaN(cur)) cur = 0;
    var next = cur + delta;
    if (next > max) next = min;
    if (next < min) next = max;
    el.value = pad2(next);
  }

  function loadSaved() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(saved)) return;
      for (var i = 0; i < saved.length && alarms.length < MAX_ALARMS; i++) {
        var a = saved[i];
        if (a && a.id && typeof a.h === 'number' && typeof a.m === 'number') {
          a.snoozeAt = 0;   // un posponer no sobrevive a una recarga
          alarms.push(a);
        }
      }
    } catch (e) {}
  }

  function openModal() {
    if (SmartWall.Ringer) SmartWall.Ringer.unlock();
    if (modal) modal.style.display = 'flex';
  }

  function init(opts) {
    var options = opts || {};
    if (typeof options.isRemoteMode === 'function') isRemoteGetter = options.isRemoteMode;
    if (typeof options.publishState === 'function') publishStateCb = options.publishState;
    if (typeof options.sendCommand === 'function') sendCommandCb = options.sendCommand;

    modal = document.getElementById('modal-alarm');
    elList = document.getElementById('alarm-list');
    inH = document.getElementById('input-alarm-h');
    inM = document.getElementById('input-alarm-m');
    inLabel = document.getElementById('input-alarm-label');
    btnRepeat = document.getElementById('btn-alarm-repeat');
    btnOpen = document.getElementById('btn-alarm-open');
    btnOpenRemote = document.getElementById('btn-remote-alarm');
    overlay = document.getElementById('alarm-ring');
    elRingTitle = document.getElementById('alarm-ring-title');
    elRingTime = document.getElementById('alarm-ring-time');

    if (!isRemoteGetter()) loadSaved();
    renderUI();

    if (btnOpen) btnOpen.addEventListener('click', openModal);
    if (btnOpenRemote) btnOpenRemote.addEventListener('click', openModal);

    var map = [
      ['btn-alarm-h-down', inH, -1, 0, 23], ['btn-alarm-h-up', inH, 1, 0, 23],
      ['btn-alarm-m-down', inM, -5, 0, 59], ['btn-alarm-m-up', inM, 5, 0, 59]
    ];
    for (var i = 0; i < map.length; i++) {
      (function(row) {
        var b = document.getElementById(row[0]);
        if (b) b.addEventListener('click', function() { stepNum(row[1], row[2], row[3], row[4]); });
      })(map[i]);
    }

    if (btnRepeat) {
      btnRepeat.addEventListener('click', function() {
        repeatMode = repeatMode === 'daily' ? 'once' : 'daily';
        btnRepeat.textContent = repeatMode === 'daily' ? 'Todos los días' : 'Una vez';
      });
    }

    var btnAdd = document.getElementById('btn-alarm-add');
    if (btnAdd) {
      btnAdd.addEventListener('click', function() {
        add(inH ? inH.value : 7, inM ? inM.value : 0, inLabel ? inLabel.value : '', repeatMode);
        if (inLabel) inLabel.value = '';
      });
    }

    var btnStop = document.getElementById('btn-alarm-stop');
    var btnSnooze = document.getElementById('btn-alarm-snooze');
    if (btnStop) btnStop.addEventListener('click', stop);
    if (btnSnooze) btnSnooze.addEventListener('click', snooze);

    // Revisión cada 5 s (coste despreciable) y al volver a primer plano
    checkInterval = setInterval(function() {
      check();
      if (btnOpen && !isRemoteGetter()) {
        var t = nextAlarmText();
        var txt = t ? '⏰ ' + t : '⏰ Alarma';
        if (btnOpen.textContent !== txt) btnOpen.textContent = txt;
      }
    }, 5000);
    document.addEventListener('visibilitychange', function() {
      if (!document.hidden) check();
    });
    check();
  }

  SmartWall.Alarm = {
    init: init,
    getSyncState: getSyncState,
    applyRemoteState: applyRemoteState,
    add: add,
    toggle: toggle,
    remove: remove,
    stop: stop,
    snooze: snooze,
    restoreLocal: function() {
      alarms = [];
      loadSaved();
      ring = null;
      renderUI();
    },
    isBusy: function() { return !!ring; }
  };
})(window);
