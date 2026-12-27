// SMART WALL · TIMBRE COMPARTIDO (temporizadores y alarmas)
// Un único AudioContext y un único bucle de sonido mientras haya algo sonando.

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  var ctx = null;
  var keys = {};
  var loop = null;
  var repeats = 0;
  var MAX_REPEATS = 25;      // ~55 s
  var REPEAT_MS = 2200;

  function unlock() {
    try {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return;
      if (!ctx) ctx = new Ctx();
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') ctx.resume();
    } catch (e) {}
  }

  function chime() {
    try {
      unlock();
      if (!ctx) return;
      var now = ctx.currentTime;
      var notes = [880, 1108.73, 1318.51, 880, 1108.73, 1318.51];
      for (var i = 0; i < notes.length; i++) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        var start = now + i * 0.14 + (i >= 3 ? 0.35 : 0);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(notes[i], start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.7, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.48);
      }
    } catch (e) {}
  }

  function hasKeys() {
    for (var k in keys) {
      if (keys.hasOwnProperty(k)) return true;
    }
    return false;
  }

  function stopLoop() {
    if (loop) {
      clearInterval(loop);
      loop = null;
    }
    repeats = 0;
  }

  function start(key) {
    var wasEmpty = !hasKeys();
    keys[key] = true;
    if (wasEmpty || !loop) {
      stopLoop();
      chime();
      loop = setInterval(function() {
        repeats++;
        if (repeats >= MAX_REPEATS || !hasKeys()) {
          stopLoop();
          return;
        }
        chime();
      }, REPEAT_MS);
    }
  }

  function stop(key) {
    delete keys[key];
    if (!hasKeys()) stopLoop();
  }

  SmartWall.Ringer = {
    unlock: unlock,
    start: start,
    stop: stop,
    chime: chime
  };
})(window);
