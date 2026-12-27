// SMART WALL · TEMPORIZADOR APPLE (5 MIN · 10 MIN · PERSONALIZAR)
// Intervalo bajo demanda (cero consumo de CPU en reposo) y sincronización remota

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  var isRemoteGetter = function() { return false; };
  var publishStateCb = function() {};
  var sendCommandCb = function() {};

  var widgetTimer = null;
  var elTimerDisplay = null;
  var elTimerStatusText = null;
  var elTimerActiveBtns = null;
  var btnTimerToggle = null;
  var btnTimerReset = null;
  var btnTimer5 = null;
  var btnTimer10 = null;
  var btnTimerCustom = null;

  var elRemoteTimerDisplay = null;
  var elRemoteTimerStatus = null;
  var btnRemoteTimer5 = null;
  var btnRemoteTimer10 = null;
  var btnRemoteTimerCustom = null;
  var btnRemoteTimerToggle = null;
  var btnRemoteTimerReset = null;

  var modalTimer = null;
  var inputTimerMins = null;
  var inputTimerSecs = null;
  var inputTimerLabel = null;
  var btnTimerCustomStart = null;

  var timerState = {
    status: 'idle',
    totalSec: 0,
    remainingSec: 0,
    endAt: 0,
    label: '',
    activePreset: 0
  };

  var timerAudioCtx = null;
  var timerAlarmInterval = null;
  var timerAlarmCount = 0;
  var timerTickInterval = null;
  var timerExactFinishTimeout = null;

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatTimerClock(sec) {
    var safe = Math.max(0, Math.floor(sec || 0));
    var hrs = Math.floor(safe / 3600);
    var mins = Math.floor((safe % 3600) / 60);
    var secs = safe % 60;
    if (hrs > 0) {
      return hrs + ':' + pad2(mins) + ':' + pad2(secs);
    }
    return pad2(mins) + ':' + pad2(secs);
  }

  function unlockTimerAudio() {
    try {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return;
      if (!timerAudioCtx) {
        timerAudioCtx = new Ctx();
      }
      if (timerAudioCtx.state === 'suspended' && typeof timerAudioCtx.resume === 'function') {
        timerAudioCtx.resume();
      }
    } catch (e) {}
  }

  function playTimerChimeOnce() {
    try {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return;
      if (!timerAudioCtx) timerAudioCtx = new Ctx();
      if (timerAudioCtx.state === 'suspended' && typeof timerAudioCtx.resume === 'function') {
        timerAudioCtx.resume();
      }

      var now = timerAudioCtx.currentTime;
      // Doble arpegio (2 repeticiones) con onda triangular: más audible en el
      // altavoz pequeño del iPad que una senoidal pura.
      var notes = [880, 1108.73, 1318.51, 880, 1108.73, 1318.51];
      for (var i = 0; i < notes.length; i++) {
        var osc = timerAudioCtx.createOscillator();
        var gain = timerAudioCtx.createGain();
        var start = now + i * 0.14 + (i >= 3 ? 0.35 : 0);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(notes[i], start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.7, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
        osc.connect(gain);
        gain.connect(timerAudioCtx.destination);
        osc.start(start);
        osc.stop(start + 0.48);
      }
    } catch (e) {}
  }

  function stopTimerAlarm() {
    if (timerAlarmInterval) {
      clearInterval(timerAlarmInterval);
      timerAlarmInterval = null;
    }
    timerAlarmCount = 0;
  }

  function startTimerAlarm() {
    stopTimerAlarm();
    if (isRemoteGetter()) return;
    playTimerChimeOnce();
    timerAlarmInterval = setInterval(function() {
      timerAlarmCount++;
      if (timerAlarmCount >= 25 || timerState.status !== 'ringing') {
        stopTimerAlarm();
        return;
      }
      playTimerChimeOnce();
    }, 2200);
  }

  function stopTickLoop() {
    if (timerTickInterval) {
      clearInterval(timerTickInterval);
      timerTickInterval = null;
    }
    if (timerExactFinishTimeout) {
      clearTimeout(timerExactFinishTimeout);
      timerExactFinishTimeout = null;
    }
  }

  function onTick() {
    if (timerState.status !== 'running') {
      stopTickLoop();
      return;
    }
    var rem = getLiveTimerRemainingSec();
    timerState.remainingSec = rem;

    if (rem <= 0 && !isRemoteGetter()) {
      stopTickLoop();
      timerState.status = 'ringing';
      timerState.remainingSec = 0;
      timerState.endAt = 0;
      saveTimerState();
      renderTimerUI();
      startTimerAlarm();
      publishStateCb();
    } else {
      renderTimerUI();
      if (rem <= 0 && isRemoteGetter()) {
        stopTickLoop();
      }
    }
  }

  function syncTickLoop() {
    stopTickLoop();
    if (timerState.status !== 'running') return;

    timerTickInterval = setInterval(onTick, 1000);

    if (timerState.endAt > 0) {
      var msLeft = Math.max(50, timerState.endAt - Date.now() + 30);
      if (msLeft < 24 * 3600 * 1000) {
        timerExactFinishTimeout = setTimeout(onTick, msLeft);
      }
    }
  }

  function saveTimerState() {
    if (isRemoteGetter()) return;
    try {
      localStorage.setItem('smartwall_timer_state', JSON.stringify(timerState));
    } catch (e) {}
  }

  function getLiveTimerRemainingSec() {
    if (timerState.status === 'running' && timerState.endAt > 0) {
      return Math.max(0, Math.ceil((timerState.endAt - Date.now()) / 1000));
    }
    return Math.max(0, Math.floor(timerState.remainingSec || 0));
  }

  function renderTimerUI() {
    var rem = getLiveTimerRemainingSec();
    var formatted = formatTimerClock(rem);
    var st = timerState.status;
    var isRunning = st === 'running';
    var isPaused = st === 'paused';
    var isRinging = st === 'ringing';
    var isActive = isRunning || isPaused || isRinging;

    var remoteStatusText = 'Listo';
    var inlineStatusText = '';
    if (isRunning) {
      remoteStatusText = timerState.label ? timerState.label : 'En marcha';
      inlineStatusText = timerState.label ? timerState.label : '';
    } else if (isPaused) {
      remoteStatusText = (timerState.label ? timerState.label + ' · ' : '') + 'En pausa';
      inlineStatusText = timerState.label ? (timerState.label + ' · Pausa') : 'Pausa';
    } else if (isRinging) {
      remoteStatusText = '🔔 ' + (timerState.label ? timerState.label + ' · ' : '') + '¡Tiempo terminado!';
      inlineStatusText = '🔔 ' + (timerState.label ? timerState.label : '¡Tiempo terminado!');
    }

    if (elTimerDisplay) elTimerDisplay.textContent = formatted;
    if (elTimerStatusText) {
      elTimerStatusText.textContent = inlineStatusText;
      elTimerStatusText.style.display = inlineStatusText ? 'inline-block' : 'none';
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
    if (btnTimer5) btnTimer5.classList.toggle('active', isActive && timerState.activePreset === 5);
    if (btnTimer10) btnTimer10.classList.toggle('active', isActive && timerState.activePreset === 10);
    if (btnTimerCustom) btnTimerCustom.classList.toggle('active', isActive && timerState.activePreset === 0);

    // Vista Control Remoto
    if (elRemoteTimerDisplay) elRemoteTimerDisplay.textContent = formatted;
    if (elRemoteTimerStatus) elRemoteTimerStatus.textContent = remoteStatusText;
    if (btnRemoteTimerToggle) {
      btnRemoteTimerToggle.style.display = (isRunning || isPaused) ? 'inline-flex' : 'none';
      btnRemoteTimerToggle.textContent = isRunning ? '⏸' : '▶';
      btnRemoteTimerToggle.setAttribute('aria-label', isRunning ? 'Pausar temporizador' : 'Reanudar temporizador');
    }
    if (btnRemoteTimerReset) {
      btnRemoteTimerReset.style.display = isActive ? 'inline-flex' : 'none';
    }
    if (btnRemoteTimer5) btnRemoteTimer5.classList.toggle('active', isActive && timerState.activePreset === 5);
    if (btnRemoteTimer10) btnRemoteTimer10.classList.toggle('active', isActive && timerState.activePreset === 10);
  }

  function startTimer(seconds, label, presetMins) {
    var secs = Math.max(1, Math.floor(seconds || 0));
    stopTimerAlarm();
    unlockTimerAudio();
    timerState = {
      status: 'running',
      totalSec: secs,
      remainingSec: secs,
      endAt: Date.now() + secs * 1000,
      label: String(label || '').trim(),
      activePreset: presetMins || 0
    };
    saveTimerState();
    renderTimerUI();
    syncTickLoop();
    publishStateCb();
  }

  function toggleTimerPause() {
    unlockTimerAudio();
    if (timerState.status === 'running') {
      var rem = getLiveTimerRemainingSec();
      timerState.status = 'paused';
      timerState.remainingSec = rem;
      timerState.endAt = 0;
    } else if (timerState.status === 'paused' && timerState.remainingSec > 0) {
      timerState.status = 'running';
      timerState.endAt = Date.now() + timerState.remainingSec * 1000;
    }
    saveTimerState();
    renderTimerUI();
    syncTickLoop();
    publishStateCb();
  }

  function resetTimer() {
    stopTimerAlarm();
    stopTickLoop();
    timerState = {
      status: 'idle',
      totalSec: 0,
      remainingSec: 0,
      endAt: 0,
      label: '',
      activePreset: 0
    };
    saveTimerState();
    renderTimerUI();
    publishStateCb();
  }

  function openTimerCustomModal() {
    if (modalTimer) modalTimer.style.display = 'flex';
  }

  function getSyncState() {
    return {
      st: timerState.status,
      rem: getLiveTimerRemainingSec(),
      end: timerState.endAt,
      lbl: timerState.label,
      pre: timerState.activePreset
    };
  }

  function applyRemoteState(remoteTimer) {
    if (!remoteTimer) return;
    var rem = remoteTimer.rem || 0;
    var st = remoteTimer.st || 'idle';
    // Anclar el conteo regresivo local al tiempo restante recibido para evitar desfase de relojes
    var computedEnd = st === 'running' ? (Date.now() + rem * 1000) : 0;
    timerState = {
      status: st,
      totalSec: rem,
      remainingSec: rem,
      endAt: computedEnd,
      label: remoteTimer.lbl || '',
      activePreset: remoteTimer.pre || 0
    };
    renderTimerUI();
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

  function init(opts) {
    var options = opts || {};
    if (typeof options.isRemoteMode === 'function') isRemoteGetter = options.isRemoteMode;
    if (typeof options.publishState === 'function') publishStateCb = options.publishState;
    if (typeof options.sendCommand === 'function') sendCommandCb = options.sendCommand;

    widgetTimer = document.getElementById('widget-timer');
    elTimerDisplay = document.getElementById('timer-display');
    elTimerStatusText = document.getElementById('timer-status-text');
    elTimerActiveBtns = document.getElementById('timer-active-btns');
    btnTimerToggle = document.getElementById('btn-timer-toggle');
    btnTimerReset = document.getElementById('btn-timer-reset');
    btnTimer5 = document.getElementById('btn-timer-5');
    btnTimer10 = document.getElementById('btn-timer-10');
    btnTimerCustom = document.getElementById('btn-timer-custom');

    elRemoteTimerDisplay = document.getElementById('remote-timer-display');
    elRemoteTimerStatus = document.getElementById('remote-timer-status');
    btnRemoteTimer5 = document.getElementById('btn-remote-timer-5');
    btnRemoteTimer10 = document.getElementById('btn-remote-timer-10');
    btnRemoteTimerCustom = document.getElementById('btn-remote-timer-custom');
    btnRemoteTimerToggle = document.getElementById('btn-remote-timer-toggle');
    btnRemoteTimerReset = document.getElementById('btn-remote-timer-reset');

    modalTimer = document.getElementById('modal-timer');
    inputTimerMins = document.getElementById('input-timer-mins');
    inputTimerSecs = document.getElementById('input-timer-secs');
    inputTimerLabel = document.getElementById('input-timer-label');
    btnTimerCustomStart = document.getElementById('btn-timer-custom-start');

    if (!isRemoteGetter()) {
      try {
        var savedTimer = JSON.parse(localStorage.getItem('smartwall_timer_state') || 'null');
        if (savedTimer && savedTimer.status) {
          if (savedTimer.status === 'running' && savedTimer.endAt > 0) {
            var left = Math.ceil((savedTimer.endAt - Date.now()) / 1000);
            if (left > 0) {
              timerState = savedTimer;
              timerState.remainingSec = left;
            } else {
              timerState = { status: 'idle', totalSec: 0, remainingSec: 0, endAt: 0, label: '', activePreset: 0 };
              saveTimerState();
            }
          } else if (savedTimer.status === 'paused' && savedTimer.remainingSec > 0) {
            timerState = savedTimer;
          }
        }
      } catch (e) {}
    }

    renderTimerUI();
    syncTickLoop();

    if (btnTimer5) {
      btnTimer5.addEventListener('click', function() { startTimer(5 * 60, '', 5); });
    }
    if (btnTimer10) {
      btnTimer10.addEventListener('click', function() { startTimer(10 * 60, '', 10); });
    }
    if (btnTimerCustom) {
      btnTimerCustom.addEventListener('click', function() {
        unlockTimerAudio();
        openTimerCustomModal();
      });
    }
    if (btnTimerToggle) {
      btnTimerToggle.addEventListener('click', toggleTimerPause);
    }
    if (btnTimerReset) {
      btnTimerReset.addEventListener('click', resetTimer);
    }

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
    if (btnRemoteTimerCustom) {
      btnRemoteTimerCustom.addEventListener('click', openTimerCustomModal);
    }
    if (btnRemoteTimerToggle) {
      btnRemoteTimerToggle.addEventListener('click', function() {
        sendCommandCb({ type: 'cmd', action: 'timer_toggle' });
      });
    }
    if (btnRemoteTimerReset) {
      btnRemoteTimerReset.addEventListener('click', function() {
        sendCommandCb({ type: 'cmd', action: 'timer_reset' });
      });
    }

    var timerChipPills = document.querySelectorAll('#timer-quick-chips .filter-pill');
    for (var i = 0; i < timerChipPills.length; i++) {
      (function(chip) {
        chip.addEventListener('click', function() {
          for (var c = 0; c < timerChipPills.length; c++) {
            timerChipPills[c].classList.remove('active');
          }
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
    toggleTimerPause: toggleTimerPause,
    resetTimer: resetTimer,
    unlockTimerAudio: unlockTimerAudio,
    getSyncState: getSyncState,
    applyRemoteState: applyRemoteState
  };
})(window);
