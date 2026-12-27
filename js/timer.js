// SMART WALL · TEMPORIZADORES MÚLTIPLES (hasta 4 a la vez)
// Intervalo bajo demanda (cero consumo de CPU en reposo) y sincronización remota.

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  var MAX_TIMERS = 4;
  var STORAGE_KEY = 'smartwall_timers';

  var isRemoteGetter = function() { return false; };
  var publishStateCb = function() {};
  var sendCommandCb = function() {};

  var widgetTimer = null;
  var elTimerDisplay = null;
  var elTimerStatusText = null;
  var elTimerActiveBtns = null;
  var elTimerBadge = null;
  var btnTimerToggle = null;
  var btnTimerReset = null;
  var btnTimer5 = null;
  var btnTimer10 = null;
  var btnTimerCustom = null;

  var elRemoteTimerDisplay = null;
  var elRemoteTimerStatus = null;
  var elRemoteTimerList = null;
  var btnRemoteTimer5 = null;
  var btnRemoteTimer10 = null;
  var btnRemoteTimerCustom = null;
  var btnRemoteTimerToggle = null;
  var btnRemoteTimerReset = null;

  var modalTimer = null;
  var elTimerList = null;
  var inputTimerMins = null;
  var inputTimerSecs = null;
  var inputTimerLabel = null;
  var btnTimerCustomStart = null;

  // [{ id, status: running|paused|ringing, totalSec, remainingSec, endAt, label, preset }]
  var timers = [];
  var tickInterval = null;
  var exactFinishTimeout = null;

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatClock(sec) {
    var safe = Math.max(0, Math.floor(sec || 0));
    var hrs = Math.floor(safe / 3600);
    var mins = Math.floor((safe % 3600) / 60);
    var secs = safe % 60;
    if (hrs > 0) return hrs + ':' + pad2(mins) + ':' + pad2(secs);
    return pad2(mins) + ':' + pad2(secs);
  }

  function newId() {
    return 't' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
  }

  function unlockTimerAudio() {
    if (SmartWall.Ringer) SmartWall.Ringer.unlock();
  }

  function liveRem(t) {
    if (t.status === 'running' && t.endAt > 0) {
      return Math.max(0, Math.ceil((t.endAt - Date.now()) / 1000));
    }
    return Math.max(0, Math.floor(t.remainingSec || 0));
  }

  function findTimer(id) {
    for (var i = 0; i < timers.length; i++) {
      if (timers[i].id === id) return timers[i];
    }
    return null;
  }

  function removeTimer(id) {
    for (var i = 0; i < timers.length; i++) {
      if (timers[i].id === id) {
        timers.splice(i, 1);
        return;
      }
    }
  }

  // Temporizador "principal": el que suena, si no el que termina antes, si no uno en pausa.
  function getPrimary() {
    var best = null;
    var i;
    for (i = 0; i < timers.length; i++) {
      if (timers[i].status === 'ringing') return timers[i];
    }
    for (i = 0; i < timers.length; i++) {
      if (timers[i].status === 'running' && (!best || liveRem(timers[i]) < liveRem(best))) best = timers[i];
    }
    if (best) return best;
    for (i = 0; i < timers.length; i++) {
      if (timers[i].status === 'paused') return timers[i];
    }
    return null;
  }

  function stopTickLoop() {
    if (tickInterval) {
      clearInterval(tickInterval);
      tickInterval = null;
    }
    if (exactFinishTimeout) {
      clearTimeout(exactFinishTimeout);
      exactFinishTimeout = null;
    }
  }

  function save() {
    if (isRemoteGetter()) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(timers));
    } catch (e) {}
  }

  function anyRunning() {
    for (var i = 0; i < timers.length; i++) {
      if (timers[i].status === 'running') return true;
    }
    return false;
  }

  function syncTickLoop() {
    stopTickLoop();
    if (!anyRunning()) return;
    tickInterval = setInterval(onTick, 1000);

    var soonest = 0;
    for (var i = 0; i < timers.length; i++) {
      if (timers[i].status === 'running' && timers[i].endAt > 0) {
        if (!soonest || timers[i].endAt < soonest) soonest = timers[i].endAt;
      }
    }
    if (soonest) {
      var msLeft = Math.max(50, soonest - Date.now() + 30);
      if (msLeft < 24 * 3600 * 1000) exactFinishTimeout = setTimeout(onTick, msLeft);
    }
  }

  function onTick() {
    var changed = false;
    var remote = isRemoteGetter();
    var liveLeft = false;

    for (var i = 0; i < timers.length; i++) {
      var t = timers[i];
      if (t.status !== 'running') continue;
      var rem = liveRem(t);
      t.remainingSec = rem;
      if (rem <= 0 && !remote) {
        t.status = 'ringing';
        t.remainingSec = 0;
        t.endAt = 0;
        if (SmartWall.Ringer) SmartWall.Ringer.start('timer:' + t.id);
        changed = true;
      } else if (rem > 0) {
        liveLeft = true;
      }
    }

    if (changed) {
      save();
      renderUI();
      syncTickLoop();
      publishStateCb();
      return;
    }
    renderUI();
    if (!liveLeft) stopTickLoop();
  }

  function statusLabel(t) {
    if (t.status === 'ringing') return '🔔 ' + (t.label || '¡Tiempo terminado!');
    if (t.status === 'paused') return (t.label ? t.label + ' · ' : '') + 'En pausa';
    return t.label || 'En marcha';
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

  function renderList(container) {
    if (!container) return;
    while (container.firstChild) container.removeChild(container.firstChild);
    if (timers.length === 0) {
      container.style.display = 'none';
      return;
    }
    container.style.display = 'block';
    for (var i = 0; i < timers.length; i++) {
      (function(t) {
        var row = document.createElement('div');
        row.className = 'timer-list-row' + (t.status === 'ringing' ? ' ringing' : '');
        var time = document.createElement('span');
        time.className = 'timer-list-time';
        time.textContent = formatClock(liveRem(t));
        var name = document.createElement('span');
        name.className = 'timer-list-name';
        name.textContent = statusLabel(t);
        row.appendChild(time);
        row.appendChild(name);
        if (t.status !== 'ringing') {
          row.appendChild(makeBtn('timer-ctrl-btn', t.status === 'running' ? '⏸' : '▶',
            t.status === 'running' ? 'Pausar' : 'Reanudar', function() { toggleTimer(t.id); }));
        }
        row.appendChild(makeBtn('timer-ctrl-btn stop', '✕', 'Detener', function() { resetTimer(t.id); }));
        container.appendChild(row);
      })(timers[i]);
    }
  }

  function renderUI() {
    var p = getPrimary();
    var formatted = p ? formatClock(liveRem(p)) : '00:00';
    var st = p ? p.status : 'idle';
    var isRunning = st === 'running';
    var isPaused = st === 'paused';
    var isRinging = st === 'ringing';
    var isActive = !!p;

    var remoteStatusText = 'Listo';
    var inlineStatusText = '';
    if (p) {
      if (isRunning) {
        remoteStatusText = p.label ? p.label : 'En marcha';
        inlineStatusText = p.label ? p.label : '';
      } else if (isPaused) {
        remoteStatusText = (p.label ? p.label + ' · ' : '') + 'En pausa';
        inlineStatusText = p.label ? (p.label + ' · Pausa') : 'Pausa';
      } else if (isRinging) {
        remoteStatusText = '🔔 ' + (p.label ? p.label + ' · ' : '') + '¡Tiempo terminado!';
        inlineStatusText = '🔔 ' + (p.label ? p.label : '¡Tiempo terminado!');
      }
    }

    if (elTimerDisplay) elTimerDisplay.textContent = formatted;
    if (elTimerStatusText) {
      elTimerStatusText.textContent = inlineStatusText;
      elTimerStatusText.style.display = inlineStatusText ? 'inline-block' : 'none';
    }
    if (elTimerBadge) {
      elTimerBadge.textContent = '+' + (timers.length - 1);
      elTimerBadge.style.display = timers.length > 1 ? 'inline-block' : 'none';
    }
    if (widgetTimer) {
      widgetTimer.classList.toggle('running', isRunning);
      widgetTimer.classList.toggle('ringing', isRinging);
    }
    if (elTimerActiveBtns) elTimerActiveBtns.style.display = isActive ? 'flex' : 'none';
    if (btnTimerToggle) {
      btnTimerToggle.style.display = isRinging ? 'none' : 'inline-flex';
      btnTimerToggle.textContent = isRunning ? '⏸' : '▶';
      btnTimerToggle.setAttribute('aria-label', isRunning ? 'Pausar temporizador' : 'Reanudar temporizador');
    }
    var pre = p ? p.preset : -1;
    if (btnTimer5) btnTimer5.classList.toggle('active', pre === 5);
    if (btnTimer10) btnTimer10.classList.toggle('active', pre === 10);
    if (btnTimerCustom) btnTimerCustom.classList.toggle('active', isActive && pre === 0);

    if (elRemoteTimerDisplay) elRemoteTimerDisplay.textContent = formatted;
    if (elRemoteTimerStatus) {
      elRemoteTimerStatus.textContent = remoteStatusText + (timers.length > 1 ? ' · +' + (timers.length - 1) : '');
    }
    if (btnRemoteTimerToggle) {
      btnRemoteTimerToggle.style.display = (isRunning || isPaused) ? 'inline-flex' : 'none';
      btnRemoteTimerToggle.textContent = isRunning ? '⏸' : '▶';
      btnRemoteTimerToggle.setAttribute('aria-label', isRunning ? 'Pausar temporizador' : 'Reanudar temporizador');
    }
    if (btnRemoteTimerReset) btnRemoteTimerReset.style.display = isActive ? 'inline-flex' : 'none';
    if (btnRemoteTimer5) btnRemoteTimer5.classList.toggle('active', pre === 5);
    if (btnRemoteTimer10) btnRemoteTimer10.classList.toggle('active', pre === 10);

    renderList(elRemoteTimerList);
    renderList(elTimerList);
  }

  function startTimer(seconds, label, presetMins) {
    var secs = Math.max(1, Math.floor(seconds || 0));
    unlockTimerAudio();
    if (timers.length >= MAX_TIMERS) {
      // Reemplaza el más antiguo que ya no corre; si todos corren, descarta el más antiguo.
      var drop = 0;
      for (var i = 0; i < timers.length; i++) {
        if (timers[i].status !== 'running') { drop = i; break; }
      }
      resetTimer(timers[drop].id, true);
    }
    timers.push({
      id: newId(),
      status: 'running',
      totalSec: secs,
      remainingSec: secs,
      endAt: Date.now() + secs * 1000,
      label: String(label || '').trim(),
      preset: presetMins || 0
    });
    save();
    renderUI();
    syncTickLoop();
    publishStateCb();
  }

  function toggleTimer(id) {
    unlockTimerAudio();
    var t = id ? findTimer(id) : getPrimary();
    if (!t) return;
    if (isRemoteGetter()) {
      sendCommandCb({ type: 'cmd', action: 'timer_toggle', id: t.id });
      return;
    }
    if (t.status === 'running') {
      t.remainingSec = liveRem(t);
      t.status = 'paused';
      t.endAt = 0;
    } else if (t.status === 'paused' && t.remainingSec > 0) {
      t.status = 'running';
      t.endAt = Date.now() + t.remainingSec * 1000;
    }
    save();
    renderUI();
    syncTickLoop();
    publishStateCb();
  }

  function resetTimer(id, silent) {
    var t = id ? findTimer(id) : getPrimary();
    if (!t) return;
    if (isRemoteGetter()) {
      sendCommandCb({ type: 'cmd', action: 'timer_reset', id: t.id });
      return;
    }
    if (SmartWall.Ringer) SmartWall.Ringer.stop('timer:' + t.id);
    removeTimer(t.id);
    if (silent) return;
    save();
    renderUI();
    syncTickLoop();
    publishStateCb();
  }

  function openTimerCustomModal() {
    if (modalTimer) modalTimer.style.display = 'flex';
  }

  function getSyncState() {
    var out = [];
    for (var i = 0; i < timers.length; i++) {
      var t = timers[i];
      out.push({ id: t.id, st: t.status, rem: liveRem(t), lbl: t.label, pre: t.preset });
    }
    return out;
  }

  function applyRemoteState(list) {
    if (!Array.isArray(list)) return;
    var next = [];
    for (var i = 0; i < list.length && i < MAX_TIMERS; i++) {
      var r = list[i] || {};
      var st = r.st === 'running' || r.st === 'paused' || r.st === 'ringing' ? r.st : 'paused';
      var rem = Math.max(0, Math.floor(r.rem || 0));
      next.push({
        id: String(r.id || ('r' + i)),
        status: st,
        totalSec: rem,
        remainingSec: rem,
        // Anclado al tiempo restante recibido para evitar desfase entre relojes
        endAt: st === 'running' ? Date.now() + rem * 1000 : 0,
        label: r.lbl || '',
        preset: r.pre || 0
      });
    }
    timers = next;
    renderUI();
    syncTickLoop();
  }

  function stepInputValue(inputEl, delta, minVal, maxVal, wrap) {
    if (!inputEl) return;
    var cur = parseInt(inputEl.value, 10);
    if (isNaN(cur)) cur = 0;
    var next = cur + delta;
    if (wrap) {
      if (next > maxVal) next = minVal;
      if (next < minVal) next = maxVal;
    } else {
      if (next > maxVal) next = maxVal;
      if (next < minVal) next = minVal;
    }
    inputEl.value = String(next);
  }

  function loadSaved() {
    try {
      var saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (!Array.isArray(saved)) return;
      for (var i = 0; i < saved.length && timers.length < MAX_TIMERS; i++) {
        var t = saved[i];
        if (!t || !t.id) continue;
        if (t.status === 'running' && t.endAt > 0) {
          var left = Math.ceil((t.endAt - Date.now()) / 1000);
          if (left > 0) {
            t.remainingSec = left;
            timers.push(t);
          } else {
            // Terminó mientras la página estaba cerrada: avisar al volver
            t.status = 'ringing';
            t.remainingSec = 0;
            t.endAt = 0;
            timers.push(t);
          }
        } else if (t.status === 'paused' && t.remainingSec > 0) {
          timers.push(t);
        }
      }
    } catch (e) {}
  }

  function init(opts) {
    var options = opts || {};
    if (typeof options.isRemoteMode === 'function') isRemoteGetter = options.isRemoteMode;
    if (typeof options.publishState === 'function') publishStateCb = options.publishState;
    if (typeof options.sendCommand === 'function') sendCommandCb = options.sendCommand;

    widgetTimer = document.getElementById('widget-timer');
    elTimerDisplay = document.getElementById('timer-display');
    elTimerStatusText = document.getElementById('timer-status-text');
    elTimerActiveBtns = document.getElementById('timer-active-btns');
    elTimerBadge = document.getElementById('timer-count-badge');
    btnTimerToggle = document.getElementById('btn-timer-toggle');
    btnTimerReset = document.getElementById('btn-timer-reset');
    btnTimer5 = document.getElementById('btn-timer-5');
    btnTimer10 = document.getElementById('btn-timer-10');
    btnTimerCustom = document.getElementById('btn-timer-custom');

    elRemoteTimerDisplay = document.getElementById('remote-timer-display');
    elRemoteTimerStatus = document.getElementById('remote-timer-status');
    elRemoteTimerList = document.getElementById('remote-timer-list');
    btnRemoteTimer5 = document.getElementById('btn-remote-timer-5');
    btnRemoteTimer10 = document.getElementById('btn-remote-timer-10');
    btnRemoteTimerCustom = document.getElementById('btn-remote-timer-custom');
    btnRemoteTimerToggle = document.getElementById('btn-remote-timer-toggle');
    btnRemoteTimerReset = document.getElementById('btn-remote-timer-reset');

    modalTimer = document.getElementById('modal-timer');
    elTimerList = document.getElementById('timer-list');
    inputTimerMins = document.getElementById('input-timer-mins');
    inputTimerSecs = document.getElementById('input-timer-secs');
    inputTimerLabel = document.getElementById('input-timer-label');
    btnTimerCustomStart = document.getElementById('btn-timer-custom-start');

    if (!isRemoteGetter()) {
      loadSaved();
      for (var r = 0; r < timers.length; r++) {
        if (timers[r].status === 'ringing' && SmartWall.Ringer) SmartWall.Ringer.start('timer:' + timers[r].id);
      }
    }

    renderUI();
    syncTickLoop();

    if (btnTimer5) btnTimer5.addEventListener('click', function() { startTimer(5 * 60, '', 5); });
    if (btnTimer10) btnTimer10.addEventListener('click', function() { startTimer(10 * 60, '', 10); });
    if (btnTimerCustom) {
      btnTimerCustom.addEventListener('click', function() {
        unlockTimerAudio();
        openTimerCustomModal();
      });
    }
    if (elTimerBadge) elTimerBadge.addEventListener('click', openTimerCustomModal);
    if (btnTimerToggle) btnTimerToggle.addEventListener('click', function() { toggleTimer(); });
    if (btnTimerReset) btnTimerReset.addEventListener('click', function() { resetTimer(); });

    if (btnRemoteTimer5) {
      btnRemoteTimer5.addEventListener('click', function() {
        sendCommandCb({ type: 'cmd', action: 'timer_start', seconds: 300, label: '', preset: 5 });
      });
    }
    if (btnRemoteTimer10) {
      btnRemoteTimer10.addEventListener('click', function() {
        sendCommandCb({ type: 'cmd', action: 'timer_start', seconds: 600, label: '', preset: 10 });
      });
    }
    if (btnRemoteTimerCustom) btnRemoteTimerCustom.addEventListener('click', openTimerCustomModal);
    if (btnRemoteTimerToggle) btnRemoteTimerToggle.addEventListener('click', function() { toggleTimer(); });
    if (btnRemoteTimerReset) btnRemoteTimerReset.addEventListener('click', function() { resetTimer(); });

    var timerChipPills = document.querySelectorAll('#timer-quick-chips .filter-pill');
    for (var i = 0; i < timerChipPills.length; i++) {
      (function(chip) {
        chip.addEventListener('click', function() {
          for (var c = 0; c < timerChipPills.length; c++) timerChipPills[c].classList.remove('active');
          chip.classList.add('active');
          var m = parseInt(chip.getAttribute('data-mins'), 10) || 1;
          if (inputTimerMins) inputTimerMins.value = String(m);
          if (inputTimerSecs) inputTimerSecs.value = '0';
        });
      })(timerChipPills[i]);
    }

    var btnTimerMinDown = document.getElementById('btn-timer-min-down');
    var btnTimerMinUp = document.getElementById('btn-timer-min-up');
    var btnTimerSecDown = document.getElementById('btn-timer-sec-down');
    var btnTimerSecUp = document.getElementById('btn-timer-sec-up');
    if (btnTimerMinDown) btnTimerMinDown.addEventListener('click', function() { stepInputValue(inputTimerMins, -1, 0, 999, false); });
    if (btnTimerMinUp) btnTimerMinUp.addEventListener('click', function() { stepInputValue(inputTimerMins, 1, 0, 999, false); });
    if (btnTimerSecDown) btnTimerSecDown.addEventListener('click', function() { stepInputValue(inputTimerSecs, -5, 0, 55, true); });
    if (btnTimerSecUp) btnTimerSecUp.addEventListener('click', function() { stepInputValue(inputTimerSecs, 5, 0, 55, true); });

    if (btnTimerCustomStart) {
      btnTimerCustomStart.addEventListener('click', function() {
        var m = Math.max(0, parseInt(inputTimerMins ? inputTimerMins.value : '0', 10) || 0);
        var s = Math.max(0, Math.min(59, parseInt(inputTimerSecs ? inputTimerSecs.value : '0', 10) || 0));
        var total = m * 60 + s;
        if (total <= 0) return;
        var lbl = inputTimerLabel ? String(inputTimerLabel.value || '').trim() : '';
        if (modalTimer) modalTimer.style.display = 'none';
        if (isRemoteGetter()) {
          sendCommandCb({ type: 'cmd', action: 'timer_start', seconds: total, label: lbl, preset: 0 });
        } else {
          startTimer(total, lbl, 0);
        }
      });
    }
  }

  SmartWall.Timer = {
    init: init,
    startTimer: startTimer,
    toggleTimerPause: toggleTimer,
    resetTimer: resetTimer,
    unlockTimerAudio: unlockTimerAudio,
    getSyncState: getSyncState,
    applyRemoteState: applyRemoteState,
    restoreLocal: function() {
      timers = [];
      loadSaved();
      renderUI();
      syncTickLoop();
    },
    isBusy: function() {
      for (var i = 0; i < timers.length; i++) {
        if (timers[i].status === 'running' || timers[i].status === 'ringing') return true;
      }
      return false;
    }
  };
})(window);
