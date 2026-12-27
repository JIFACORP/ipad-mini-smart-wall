// SMART WALL · WATCHDOG DE AUTO-RECUPERACIÓN (iPad fijo 24/7)
// Recarga la página sola cuando está ociosa y hay motivo: mantenimiento diario,
// larga suspensión de iOS, tormenta de errores o demasiado tiempo sin reiniciar.
// Nunca recarga si hay audio, temporizador, alarma, modal abierto o toque reciente.

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  var KEY_RELOADS = 'smartwall_wd_reloads';
  var KEY_DAILY = 'smartwall_wd_daily';
  var MAX_RELOADS_PER_HOUR = 3;
  var SUSPEND_GAP_MS = 5 * 60 * 1000;
  var MAX_UPTIME_MS = 48 * 3600 * 1000;
  var IDLE_AFTER_TOUCH_MS = 2 * 60 * 1000;
  var ERROR_BURST = 10;
  var ERROR_WINDOW_MS = 60 * 1000;
  var MAINTENANCE_HOUR = 4;

  var bootAt = Date.now();
  var lastBeat = Date.now();
  var lastTouch = 0;
  var errorTimes = [];
  var pendingReason = '';
  var isBusyCb = function() { return false; };

  function readJson(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || 'null');
      return v === null ? fallback : v;
    } catch (e) { return fallback; }
  }

  function writeJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }

  function reloadBudgetLeft() {
    var now = Date.now();
    var list = readJson(KEY_RELOADS, []);
    var fresh = [];
    for (var i = 0; i < list.length; i++) {
      if (now - list[i] < 3600 * 1000) fresh.push(list[i]);
    }
    writeJson(KEY_RELOADS, fresh);
    return fresh.length < MAX_RELOADS_PER_HOUR;
  }

  function modalOpen() {
    var m = document.querySelectorAll('.modal-backdrop');
    for (var i = 0; i < m.length; i++) {
      if (m[i].style.display && m[i].style.display !== 'none') return true;
    }
    return false;
  }

  function isIdle() {
    if (Date.now() - lastTouch < IDLE_AFTER_TOUCH_MS) return false;
    if (modalOpen()) return false;
    try { if (isBusyCb()) return false; } catch (e) {}
    return true;
  }

  function doReload(reason) {
    if (!reloadBudgetLeft()) return;
    var list = readJson(KEY_RELOADS, []);
    list.push(Date.now());
    writeJson(KEY_RELOADS, list);
    try { localStorage.setItem('smartwall_wd_last', reason + ' @ ' + new Date().toISOString()); } catch (e) {}
    global.location.reload();
  }

  function request(reason) {
    if (!pendingReason) pendingReason = reason;
    attempt();
  }

  function attempt() {
    if (!pendingReason) return;
    if (isIdle()) {
      var r = pendingReason;
      pendingReason = '';
      doReload(r);
    }
  }

  function todayKey(d) {
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  function onPulse() {
    var now = Date.now();
    var gap = now - lastBeat;
    lastBeat = now;

    // iOS suspendió la página un buen rato: reiniciar para renovar conexiones y reloj
    if (gap > SUSPEND_GAP_MS && !document.hidden) request('suspension');

    var d = new Date(now);
    if (d.getHours() === MAINTENANCE_HOUR && now - bootAt > 6 * 3600 * 1000) {
      var key = todayKey(d);
      var done = '';
      try { done = localStorage.getItem(KEY_DAILY) || ''; } catch (e) {}
      if (done !== key) {
        try { localStorage.setItem(KEY_DAILY, key); } catch (e) {}
        request('mantenimiento');
      }
    }

    if (now - bootAt > MAX_UPTIME_MS) request('uptime');

    attempt();
  }

  function onError() {
    var now = Date.now();
    errorTimes.push(now);
    while (errorTimes.length && now - errorTimes[0] > ERROR_WINDOW_MS) errorTimes.shift();
    if (errorTimes.length >= ERROR_BURST) {
      errorTimes = [];
      request('errores');
    }
  }

  function init(opts) {
    var options = opts || {};
    if (typeof options.isBusy === 'function') isBusyCb = options.isBusy;

    var touchEvents = ['touchstart', 'mousedown', 'keydown'];
    for (var i = 0; i < touchEvents.length; i++) {
      document.addEventListener(touchEvents[i], function() { lastTouch = Date.now(); }, true);
    }

    global.addEventListener('error', onError);
    global.addEventListener('unhandledrejection', onError);

    setInterval(onPulse, 15000);

    // Al volver a primer plano tras mucho tiempo oculta, evaluar de inmediato
    document.addEventListener('visibilitychange', function() {
      if (!document.hidden) onPulse();
    });
  }

  SmartWall.Watchdog = { init: init };
})(window);
