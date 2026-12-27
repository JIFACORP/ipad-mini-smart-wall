// SMART WALL · NÚCLEO PRINCIPAL · TEMUCO, CHILE (v27)
// Compatible con iPad Mini 2 (iOS 12.5.7 Safari)
// Orquesta: Reloj + Anti-Retención, 40 Radios con Auto-Reconexión, Casa + Modo Noche Real y Smart Connect Cifrado E2E

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  // ==========================================
  // 0. UTILIDADES COMPARTIDAS
  // ==========================================
  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function isAutoplayBlockedError(err) {
    var msg = String(err || '');
    return Boolean(err && err.name === 'NotAllowedError') ||
      msg.indexOf('not allowed') !== -1 ||
      msg.indexOf('gesture') !== -1;
  }

  function parseParamFromString(rawStr, name) {
    if (!rawStr || rawStr.length < 2) return null;
    var clean = rawStr.charAt(0) === '?' || rawStr.charAt(0) === '#' ? rawStr.substring(1) : rawStr;
    var pairs = clean.split('&');
    for (var i = 0; i < pairs.length; i++) {
      var parts = pairs[i].split('=');
      if (decodeURIComponent(parts[0]) === name) {
        return parts.length > 1 ? decodeURIComponent(parts[1]) : '';
      }
    }
    return null;
  }

  SmartWall.Utils = {
    pad2: pad2,
    escapeHtml: escapeHtml,
    shuffleArray: shuffleArray,
    isAutoplayBlockedError: isAutoplayBlockedError
  };

  var RADIO_CATALOG = SmartWall.RADIO_CATALOG || [];
  var STATIONS_MAP = SmartWall.STATIONS_MAP || {};
  var Crypto = SmartWall.Crypto;

  // ==========================================
  // 1. SALA SEGURA (CSPRNG + HASH FRAGMENT)
  // ==========================================
  var myClientId = 'cli_' + Crypto.generateRoomCode(8);
  var hostRoomId = Crypto.sanitizeRoomCode(localStorage.getItem('smartwall_room_id') || '');
  if (!hostRoomId || hostRoomId.length < 10) {
    hostRoomId = Crypto.generateRoomCode(10);
    try { localStorage.setItem('smartwall_room_id', hostRoomId); } catch (e) {}
  }

  var hashControlParam = parseParamFromString(global.location.hash, 'control');
  var queryControlParam = parseParamFromString(global.location.search, 'control');
  var rawControlParam = hashControlParam || queryControlParam;

  var isRemoteMode = false;
  var activeRoomId = hostRoomId;

  if (rawControlParam) {
    var cleanParam = Crypto.sanitizeRoomCode(rawControlParam);
    if (cleanParam) {
      isRemoteMode = true;
      activeRoomId = cleanParam;
      try { localStorage.setItem('smartwall_remote_room', cleanParam); } catch (e) {}
      // Si entró por ?control=..., migrar a #control=... para no exponer el código en Referer/logs
      if (queryControlParam && global.history && global.history.replaceState) {
        global.history.replaceState({}, document.title, global.location.pathname + '#control=' + encodeURIComponent(cleanParam));
      }
    }
  }

  // ==========================================
  // 2. RELOJ STANDBY APPLE + MICRO-SHIFT ANTI-RETENCIÓN
  // ==========================================
  var elHours = document.getElementById('clock-hours');
  var elMinutes = document.getElementById('clock-minutes');
  var elSeconds = document.getElementById('clock-seconds');
  var elDate = document.getElementById('date-display');
  var elGreeting = document.getElementById('greeting-text');
  var elClockDisplay = document.querySelector('.clock-display');

  var diasSemana = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  var meses = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
  ];

  var pixelShiftStep = 0;
  var PIXEL_SHIFTS = [
    'translate(0px, 0px)',
    'translate(2px, 1px)',
    'translate(0px, 2px)',
    'translate(-2px, 1px)',
    'translate(-1px, -1px)',
    'translate(1px, -1px)'
  ];

  function updateClock() {
    if (isRemoteMode) return;
    var now = new Date();
    if (elHours) elHours.textContent = pad2(now.getHours());
    if (elMinutes) elMinutes.textContent = pad2(now.getMinutes());
    if (elSeconds) elSeconds.textContent = pad2(now.getSeconds());

    var diaNombre = diasSemana[now.getDay()];
    var diaNum = now.getDate();
    var mesNombre = meses[now.getMonth()];

    if (elDate) elDate.textContent = diaNombre + ', ' + diaNum + ' de ' + mesNombre;

    var currentHour = now.getHours();
    if (elGreeting) {
      if (currentHour >= 6 && currentHour < 12) {
        elGreeting.textContent = 'Buenos días';
      } else if (currentHour >= 12 && currentHour < 20) {
        elGreeting.textContent = 'Buenas tardes';
      } else {
        elGreeting.textContent = 'Buenas noches';
      }
    }
  }

  setInterval(updateClock, 1000);
  updateClock();

  // Micro-desplazamiento imperceptible cada 3 min para proteger el panel IPS 24/7
  setInterval(function() {
    if (isRemoteMode || !elClockDisplay) return;
    pixelShiftStep = (pixelShiftStep + 1) % PIXEL_SHIFTS.length;
    elClockDisplay.style.transform = PIXEL_SHIFTS[pixelShiftStep];
  }, 3 * 60 * 1000);

  // ==========================================
  // 3. MOTOR DE AUDIO UNIFICADO + AUTO-RECONEXIÓN RADIOS
  // ==========================================
  var radioAudio = document.getElementById('radio-audio');
  var btnPlayPause = document.getElementById('btn-play-pause');
  var playIcon = document.getElementById('play-icon');
  var pauseIcon = document.getElementById('pause-icon');
  var streamStatus = document.getElementById('stream-status');
  var trackTitle = document.getElementById('track-title');
  var trackArtist = document.getElementById('track-artist');
  var artworkSquircle = document.getElementById('album-art');
  var artworkCoverImg = document.getElementById('artwork-cover-img');
  var artworkMonogram = document.getElementById('artwork-monogram');
  var soundWave = document.getElementById('sound-wave');
  var elRecentGrid = document.getElementById('recent-radios-grid');
  var elRemoteRecentGrid = document.getElementById('remote-recents-grid');
  var elMusicDot = document.getElementById('music-widget-dot');
  var elMusicLabel = document.getElementById('music-widget-label');
  var btnPrevTrack = document.getElementById('btn-prev-track');
  var btnNextTrack = document.getElementById('btn-next-track');

  var recentIds = ['adn', 'biobio_temuco', 'futuro'];
  try {
    var savedRecents = JSON.parse(localStorage.getItem('smartwall_recent_radios') || 'null');
    if (Array.isArray(savedRecents) && savedRecents.length > 0) {
      var valid = savedRecents.filter(function(id) { return Boolean(STATIONS_MAP[id]); });
      if (valid.length > 0) {
        recentIds = valid.slice(0, 3);
      }
    }
  } catch (e) {}

  ['adn', 'biobio_temuco', 'futuro'].forEach(function(fallbackId) {
    if (recentIds.length < 3 && recentIds.indexOf(fallbackId) === -1) {
      recentIds.push(fallbackId);
    }
  });

  var currentStationId = recentIds[0] || 'adn';
  var currentStation = STATIONS_MAP[currentStationId] || RADIO_CATALOG[0];
  var playingState = false;
  var audioUnlocked = false;
  var lastStatusText = 'En pausa · Toca Play';
  var audioMode = 'radio';

  // Reconexión automática de radio en vivo ante cortes de Wi-Fi o Icecast
  var radioDesiredPlaying = false;
  var radioReconnectTimer = null;
  var radioStallWatchTimer = null;
  var radioHealthyTimer = null;
  var radioReconnectAttempts = 0;
  var MAX_RADIO_RECONNECTS = 4;

  function clearRadioReconnect() {
    if (radioReconnectTimer) {
      clearTimeout(radioReconnectTimer);
      radioReconnectTimer = null;
    }
    if (radioStallWatchTimer) {
      clearTimeout(radioStallWatchTimer);
      radioStallWatchTimer = null;
    }
    if (radioHealthyTimer) {
      clearTimeout(radioHealthyTimer);
      radioHealthyTimer = null;
    }
  }

  function scheduleRadioReconnect() {
    if (isRemoteMode || audioMode !== 'radio' || !radioDesiredPlaying) return;
    if (radioReconnectTimer) return;

    if (radioReconnectAttempts >= MAX_RADIO_RECONNECTS) {
      setPlayingState(false, 'Stream caído · Toca Play');
      publishState();
      return;
    }

    var delays = [2500, 5000, 10000, 18000];
    var delay = delays[Math.min(radioReconnectAttempts, delays.length - 1)];
    radioReconnectAttempts++;

    setPlayingState(false, 'Reconectando radio (' + radioReconnectAttempts + '/' + MAX_RADIO_RECONNECTS + ')...');
    streamStatus.style.color = '#ffd60a';
    publishState();

    radioReconnectTimer = setTimeout(function() {
      radioReconnectTimer = null;
      if (audioMode === 'radio' && radioDesiredPlaying && !isRemoteMode) {
        startRadioStream(true);
      }
    }, delay);
  }

  function setArtworkCover(imgUrl) {
    if (!artworkSquircle || !artworkCoverImg || !artworkMonogram) return;
    if (imgUrl) {
      artworkCoverImg.onerror = function() {
        artworkCoverImg.style.display = 'none';
        artworkCoverImg.removeAttribute('src');
        artworkMonogram.style.display = 'block';
        artworkSquircle.classList.remove('has-cover');
      };
      artworkCoverImg.src = imgUrl;
      artworkCoverImg.style.display = 'block';
      artworkMonogram.style.display = 'none';
      artworkSquircle.classList.add('has-cover');
    } else {
      artworkCoverImg.onerror = null;
      artworkCoverImg.style.display = 'none';
      artworkCoverImg.removeAttribute('src');
      artworkMonogram.style.display = 'block';
      artworkSquircle.classList.remove('has-cover');
    }
  }

  function setNowPlayingMeta(meta) {
    if (!meta) return;
    if (trackTitle && meta.title !== undefined) trackTitle.textContent = meta.title;
    if (trackArtist && meta.artist !== undefined) trackArtist.textContent = meta.artist;
    if (artworkMonogram && meta.monogram) artworkMonogram.textContent = meta.monogram;
    if (artworkSquircle && meta.background) artworkSquircle.style.background = meta.background;
    setArtworkCover(meta.coverUrl || null);
  }

  function setAudioModeUI(mode) {
    if (mode === 'drive') {
      audioMode = 'drive';
      radioDesiredPlaying = false;
      clearRadioReconnect();
    } else if (mode === 'jellyfin') {
      audioMode = 'jellyfin';
      radioDesiredPlaying = false;
      clearRadioReconnect();
    } else {
      audioMode = 'radio';
    }

    if (audioMode === 'drive') {
      if (elMusicLabel) elMusicLabel.textContent = 'Mi Música · Drive';
      if (elMusicDot) {
        elMusicDot.style.background = '#30d158';
        elMusicDot.style.boxShadow = '0 0 9px rgba(48, 209, 88, 0.8)';
      }
      if (btnPrevTrack) btnPrevTrack.style.display = 'flex';
      if (btnNextTrack) btnNextTrack.style.display = 'flex';
    } else if (audioMode === 'jellyfin') {
      if (elMusicLabel) elMusicLabel.textContent = 'Jellyfin · Música';
      if (elMusicDot) {
        elMusicDot.style.background = '#00a4dc';
        elMusicDot.style.boxShadow = '0 0 9px rgba(0, 164, 220, 0.85)';
      }
      if (btnPrevTrack) btnPrevTrack.style.display = 'flex';
      if (btnNextTrack) btnNextTrack.style.display = 'flex';
    } else {
      if (elMusicLabel) elMusicLabel.textContent = 'Radio en Vivo';
      if (elMusicDot) {
        elMusicDot.style.background = '#ff375f';
        elMusicDot.style.boxShadow = '0 0 9px rgba(255, 55, 95, 0.75)';
      }
      if (btnPrevTrack) btnPrevTrack.style.display = 'none';
      if (btnNextTrack) btnNextTrack.style.display = 'none';
    }
    renderRecentRadios();
    if (SmartWall.Jellyfin) SmartWall.Jellyfin.updateTileStatusUI();
  }

  function pushRecentRadio(id) {
    if (!STATIONS_MAP[id]) return;
    var next = [id];
    for (var i = 0; i < recentIds.length; i++) {
      if (recentIds[i] !== id && next.length < 3) {
        next.push(recentIds[i]);
      }
    }
    recentIds = next;
    if (!isRemoteMode) {
      try { localStorage.setItem('smartwall_recent_radios', JSON.stringify(recentIds)); } catch (e) {}
    }
    renderRecentRadios();
  }

  function renderRecentRadios() {
    if (!elRecentGrid) return;
    var html = '';
    for (var i = 0; i < recentIds.length; i++) {
      var st = STATIONS_MAP[recentIds[i]];
      if (!st) continue;
      var activeCls = (audioMode === 'radio' && st.id === currentStationId) ? ' active' : '';
      html += '<button class="recent-radio-tile' + activeCls + '" data-id="' + escapeHtml(st.id) + '" type="button">' +
        '<span class="mini-dot" style="background:' + escapeHtml(st.color) + ';"></span>' +
        '<div class="mini-name">' + escapeHtml(st.name) + '</div>' +
      '</button>';
    }
    elRecentGrid.innerHTML = html;

    var tiles = elRecentGrid.querySelectorAll('.recent-radio-tile');
    for (var k = 0; k < tiles.length; k++) {
      (function(tile) {
        tile.addEventListener('click', function() {
          var id = tile.getAttribute('data-id');
          audioUnlocked = true;
          radioReconnectAttempts = 0;
          selectStationById(id, true);
          startRadioStream(false);
        });
      })(tiles[k]);
    }
  }

  function selectStationById(stationId, pushToRecents) {
    var st = STATIONS_MAP[stationId];
    if (!st) return false;

    currentStationId = st.id;
    currentStation = st;
    setAudioModeUI('radio');

    setNowPlayingMeta({
      title: st.name,
      artist: st.dial + ' · ' + st.sub,
      coverUrl: null,
      monogram: st.mono,
      background: 'linear-gradient(135deg, ' + st.color + ' 0%, #1c1c1e 130%)'
    });

    if (pushToRecents !== false) {
      pushRecentRadio(st.id);
    } else {
      renderRecentRadios();
    }
    return true;
  }

  function unlockAudioSilently() {
    if (audioUnlocked || isRemoteMode || playingState) return;
    audioUnlocked = true;
    try {
      radioAudio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      var p = radioAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(function() {
          if (!playingState && lastStatusText.indexOf('Toca la pantalla') !== -1) {
            lastStatusText = 'Listo para control remoto';
            streamStatus.textContent = lastStatusText;
            streamStatus.style.color = '#30d158';
            publishState();
          }
        }).catch(function() {});
      }
    } catch (e) {}
  }

  document.addEventListener('touchstart', function(e) {
    if (isRemoteMode) return;
    if (e.target && (
      e.target.closest('#btn-play-pause') ||
      e.target.closest('#btn-prev-track') ||
      e.target.closest('#btn-next-track') ||
      e.target.closest('.recent-radio-tile') ||
      e.target.closest('.catalog-station-card') ||
      e.target.closest('.drive-track-row') ||
      e.target.closest('#btn-drive-play-all') ||
      e.target.closest('.jf-track-row') ||
      e.target.closest('#btn-jf-play-all')
    )) {
      return;
    }
    unlockAudioSilently();
  }, { passive: true });

  function setPlayingState(playing, customStatus) {
    playingState = playing;
    if (playing) {
      playIcon.style.display = 'none';
      pauseIcon.style.display = 'inline-block';
      btnPlayPause.classList.add('playing');
      btnPlayPause.setAttribute('aria-label', 'Pausar audio');
      lastStatusText = customStatus || '● EN VIVO';
      streamStatus.textContent = lastStatusText;
      streamStatus.style.color = '#30d158';
      if (soundWave) soundWave.classList.remove('paused');
    } else {
      playIcon.style.display = 'inline-block';
      pauseIcon.style.display = 'none';
      btnPlayPause.classList.remove('playing');
      btnPlayPause.setAttribute('aria-label', 'Reproducir audio');
      lastStatusText = customStatus || 'En pausa';
      streamStatus.textContent = lastStatusText;
      streamStatus.style.color = customStatus && customStatus.indexOf('Toca') !== -1 ? '#ffd60a' : 'rgba(235, 235, 245, 0.45)';
      if (soundWave) soundWave.classList.add('paused');
    }
    if (SmartWall.Jellyfin) SmartWall.Jellyfin.updateTileStatusUI();
  }

  // Helper común de reproducción para Radio, Google Drive y Jellyfin Música
  function playAudioUrl(url, opts) {
    var options = opts || {};
    clearRadioReconnect();

    if (!options.fromRemote) {
      audioUnlocked = true;
    }

    lastStatusText = options.connectingLabel || 'Conectando...';
    streamStatus.textContent = lastStatusText;
    streamStatus.style.color = '#64d2ff';
    publishState();

    radioAudio.src = url;
    radioAudio.load();
    var playPromise = radioAudio.play();
    if (playPromise !== undefined) {
      playPromise.then(function() {
        audioUnlocked = true;
        if (typeof options.onPlaying === 'function') options.onPlaying();
        setPlayingState(true, options.liveLabel || '● EN VIVO');
        publishState();
      }).catch(function(err) {
        console.error('Error audio:', err);
        if (options.fromRemote && isAutoplayBlockedError(err)) {
          radioDesiredPlaying = false;
          setPlayingState(false, 'Toca la pantalla del iPad 1 vez');
          publishState();
        } else if (audioMode === 'radio' && radioDesiredPlaying) {
          scheduleRadioReconnect();
        } else {
          setPlayingState(false, options.errorLabel || 'Error · Reintentar');
          publishState();
        }
      });
    } else {
      if (typeof options.onPlaying === 'function') options.onPlaying();
      setPlayingState(true, options.liveLabel || '● EN VIVO');
      publishState();
    }
  }

  function startRadioStream(fromRemote) {
    radioDesiredPlaying = true;
    playAudioUrl(currentStation.url, {
      fromRemote: fromRemote,
      connectingLabel: 'Conectando...',
      liveLabel: '● EN VIVO',
      errorLabel: 'Error · Reintentar'
    });
  }

  function stopRadioStream() {
    radioDesiredPlaying = false;
    radioReconnectAttempts = 0;
    clearRadioReconnect();
    radioAudio.pause();
    radioAudio.removeAttribute('src');
    radioAudio.load();
    setPlayingState(false, 'En pausa');
    publishState();
  }

  function pauseBackgroundAudio() {
    radioDesiredPlaying = false;
    clearRadioReconnect();
    if (audioMode === 'drive') {
      radioAudio.pause();
      setPlayingState(false, 'En pausa · Mi Música');
      publishState();
    } else if (audioMode === 'jellyfin') {
      radioAudio.pause();
      setPlayingState(false, 'En pausa · Jellyfin');
      publishState();
    } else {
      stopRadioStream();
    }
  }

  function resumeOrStartAudio(fromRemote) {
    if (audioMode === 'drive' && SmartWall.Drive) {
      if (!fromRemote) audioUnlocked = true;
      SmartWall.Drive.resumeOrStart(fromRemote);
      return;
    }
    if (audioMode === 'jellyfin' && SmartWall.Jellyfin) {
      if (!fromRemote) audioUnlocked = true;
      SmartWall.Jellyfin.resumeOrStart(fromRemote);
      return;
    }
    radioReconnectAttempts = 0;
    startRadioStream(fromRemote);
  }

  btnPlayPause.addEventListener('click', function() {
    if (playingState || (audioMode === 'radio' && radioDesiredPlaying && radioReconnectTimer)) {
      pauseBackgroundAudio();
    } else {
      resumeOrStartAudio(false);
    }
  });

  if (btnPrevTrack) {
    btnPrevTrack.addEventListener('click', function() {
      audioUnlocked = true;
      if (audioMode === 'jellyfin' && SmartWall.Jellyfin) {
        SmartWall.Jellyfin.playPrev(false);
      } else if (SmartWall.Drive) {
        SmartWall.Drive.playPrev(false);
      }
    });
  }

  if (btnNextTrack) {
    btnNextTrack.addEventListener('click', function() {
      audioUnlocked = true;
      if (audioMode === 'jellyfin' && SmartWall.Jellyfin) {
        SmartWall.Jellyfin.playNext(false);
      } else if (SmartWall.Drive) {
        SmartWall.Drive.playNext(false);
      }
    });
  }

  radioAudio.addEventListener('playing', function() {
    var liveLabel = '● EN VIVO';
    if (audioMode === 'drive' && SmartWall.Drive) {
      liveLabel = SmartWall.Drive.getLiveLabel();
    } else if (audioMode === 'jellyfin' && SmartWall.Jellyfin) {
      SmartWall.Jellyfin.resetConsecutiveErrors();
      liveLabel = SmartWall.Jellyfin.getLiveLabel();
    } else if (audioMode === 'radio') {
      if (radioStallWatchTimer) {
        clearTimeout(radioStallWatchTimer);
        radioStallWatchTimer = null;
      }
      if (radioHealthyTimer) clearTimeout(radioHealthyTimer);
      radioHealthyTimer = setTimeout(function() {
        radioReconnectAttempts = 0;
      }, 8000);
    }

    if (!playingState || lastStatusText !== liveLabel) {
      setPlayingState(true, liveLabel);
      publishState();
    }
  });

  radioAudio.addEventListener('waiting', function() {
    if (playingState) {
      lastStatusText = 'Cargando audio...';
      streamStatus.textContent = lastStatusText;
    }
    if (audioMode === 'radio' && radioDesiredPlaying && !radioStallWatchTimer) {
      radioStallWatchTimer = setTimeout(function() {
        radioStallWatchTimer = null;
        if (audioMode === 'radio' && radioDesiredPlaying && radioAudio.readyState < 3) {
          scheduleRadioReconnect();
        }
      }, 12000);
    }
  });

  radioAudio.addEventListener('stalled', function() {
    if (audioMode === 'radio' && radioDesiredPlaying && !radioStallWatchTimer) {
      radioStallWatchTimer = setTimeout(function() {
        radioStallWatchTimer = null;
        if (audioMode === 'radio' && radioDesiredPlaying && (radioAudio.paused || radioAudio.readyState < 3)) {
          scheduleRadioReconnect();
        }
      }, 9000);
    }
  });

  radioAudio.addEventListener('ended', function() {
    if (audioMode === 'drive' && SmartWall.Drive) {
      SmartWall.Drive.playNext(true);
    } else if (audioMode === 'jellyfin' && SmartWall.Jellyfin) {
      SmartWall.Jellyfin.playNext(true);
    } else if (audioMode === 'radio' && radioDesiredPlaying) {
      scheduleRadioReconnect();
    }
  });

  radioAudio.addEventListener('error', function() {
    var currentSrc = radioAudio.getAttribute('src') || '';
    if (currentSrc.indexOf('http') !== 0) return;

    if (audioMode === 'drive' && SmartWall.Drive && SmartWall.Drive.handleAudioError()) {
      return;
    }
    if (audioMode === 'jellyfin' && SmartWall.Jellyfin && SmartWall.Jellyfin.handleAudioError()) {
      return;
    }
    if (audioMode === 'radio' && radioDesiredPlaying) {
      scheduleRadioReconnect();
      return;
    }
    setPlayingState(false, 'Stream no disponible');
    publishState();
  });

  selectStationById(currentStationId, false);

  // ==========================================
  // 4. CATÁLOGO MODAL DE 40 RADIOS
  // ==========================================
  var modalRadios = document.getElementById('modal-radios');
  var elCatalogGrid = document.getElementById('radios-catalog-grid');
  var filterPills = document.querySelectorAll('#radio-filter-bar .filter-pill');
  var activeCategory = 'all';

  function renderRadioCatalog(cat) {
    activeCategory = cat || 'all';
    var html = '';
    RADIO_CATALOG.forEach(function(st) {
      var matchesCat = activeCategory === 'all' ||
        st.cat === activeCategory ||
        (st.cats && st.cats.indexOf(activeCategory) !== -1);
      if (!matchesCat) return;
      var isSelected = (audioMode === 'radio' && st.id === currentStationId) ? ' active' : '';
      html += '<button class="catalog-station-card' + isSelected + '" data-id="' + escapeHtml(st.id) + '" type="button">' +
        '<span class="mini-badge" style="background:' + escapeHtml(st.color) + ';">' + escapeHtml(st.mono) + '</span>' +
        '<div class="catalog-meta">' +
          '<div class="catalog-name">' + escapeHtml(st.name) + '</div>' +
          '<div class="catalog-sub">' + escapeHtml(st.dial + ' · ' + st.sub) + '</div>' +
        '</div>' +
      '</button>';
    });
    elCatalogGrid.innerHTML = html;

    var cards = elCatalogGrid.querySelectorAll('.catalog-station-card');
    for (var i = 0; i < cards.length; i++) {
      (function(card) {
        card.addEventListener('click', function() {
          var id = card.getAttribute('data-id');
          modalRadios.style.display = 'none';

          if (isRemoteMode) {
            var st = STATIONS_MAP[id];
            if (st) {
              setRemoteStatusPreview(st.name, 'Cambiando en el iPad...');
            }
            sendSyncPayload({ type: 'cmd', action: 'play_station', stationId: id });
          } else {
            audioUnlocked = true;
            radioReconnectAttempts = 0;
            selectStationById(id, true);
            startRadioStream(false);
          }
        });
      })(cards[i]);
    }
  }

  for (var fp = 0; fp < filterPills.length; fp++) {
    (function(pill) {
      pill.addEventListener('click', function() {
        for (var j = 0; j < filterPills.length; j++) filterPills[j].classList.remove('active');
        pill.classList.add('active');
        renderRadioCatalog(pill.getAttribute('data-cat'));
      });
    })(filterPills[fp]);
  }

  document.getElementById('btn-all-radios').addEventListener('click', function() {
    renderRadioCatalog(activeCategory);
    modalRadios.style.display = 'flex';
  });

  document.getElementById('btn-remote-all-radios').addEventListener('click', function() {
    renderRadioCatalog(activeCategory);
    modalRadios.style.display = 'flex';
  });

  // ==========================================
  // 5. CASA (APPLE HOME) + MODO NOCHE REAL
  // ==========================================
  var deviceTiles = document.querySelectorAll('#dashboard-view .home-tile[data-device]');
  var remoteDeviceTiles = document.querySelectorAll('.remote-device[data-device]');
  var elCount = document.getElementById('active-devices-count');

  function getTileStateLabel(tile, isOn) {
    var onLbl = tile.getAttribute('data-on-label') || 'Encendida';
    var offLbl = tile.getAttribute('data-off-label') || 'Apagada';
    return isOn ? onLbl : offLbl;
  }

  function applyNightModeVisual(isOn) {
    if (isRemoteMode) {
      document.body.classList.remove('night-mode');
      return;
    }
    document.body.classList.toggle('night-mode', Boolean(isOn));
  }

  function getDevicesStateMap() {
    var map = {};
    for (var i = 0; i < deviceTiles.length; i++) {
      var id = deviceTiles[i].getAttribute('data-device');
      if (id) map[id] = deviceTiles[i].classList.contains('on');
    }
    return map;
  }

  function updateDeviceCount() {
    if (!elCount) return;
    var active = 0;
    for (var i = 0; i < deviceTiles.length; i++) {
      var tile = deviceTiles[i];
      if (tile.getAttribute('data-device') !== 'modo-noche' && tile.classList.contains('on')) {
        active++;
      }
    }
    elCount.textContent = active > 0 ? (active + (active === 1 ? ' encendido' : ' encendidos')) : '';
  }

  function setDeviceState(deviceId, isOn) {
    for (var i = 0; i < deviceTiles.length; i++) {
      var tile = deviceTiles[i];
      if (tile.getAttribute('data-device') === deviceId) {
        tile.classList.toggle('on', Boolean(isOn));
        tile.setAttribute('aria-pressed', isOn ? 'true' : 'false');
        var stateEl = tile.querySelector('.home-tile-state');
        if (stateEl) {
          stateEl.textContent = getTileStateLabel(tile, isOn);
        }
        try { localStorage.setItem('device_' + deviceId, isOn ? 'true' : 'false'); } catch (e) {}
      }
    }
    if (deviceId === 'modo-noche') {
      applyNightModeVisual(isOn);
    }
    updateDeviceCount();
  }

  for (var dt = 0; dt < deviceTiles.length; dt++) {
    (function(tile) {
      var id = tile.getAttribute('data-device');
      var isSavedOn = localStorage.getItem('device_' + id) === 'true';
      setDeviceState(id, isSavedOn);

      tile.addEventListener('click', function() {
        var nextOn = !tile.classList.contains('on');
        setDeviceState(id, nextOn);
        publishState();
      });
    })(deviceTiles[dt]);
  }

  updateDeviceCount();

  // ==========================================
  // 6. SMART CONNECT CIFRADO E2E (NTFY SSE)
  // ==========================================
  var syncEventSource = null;
  var elNetworkStatus = document.getElementById('network-status');
  var elDashboardView = document.getElementById('dashboard-view');
  var elRemoteView = document.getElementById('remote-view');
  var elRemoteRoomLabel = document.getElementById('remote-room-label');
  var elRemoteTrackTitle = document.getElementById('remote-track-title');
  var elRemoteTrackStatus = document.getElementById('remote-track-status');
  var elRemotePlayBtn = document.getElementById('remote-btn-play');
  var elRemotePlayLabel = document.getElementById('remote-play-label');
  var elRemotePrevBtn = document.getElementById('remote-btn-prev');
  var elRemoteNextBtn = document.getElementById('remote-btn-next');
  var elRemoteShuffleBtn = document.getElementById('remote-btn-shuffle');
  var remoteHostAudioMode = 'radio';

  function getTopicName() {
    return Crypto.deriveTopicName(activeRoomId);
  }

  function setSyncIndicator(state) {
    var dot = isRemoteMode
      ? document.getElementById('remote-sync-dot')
      : document.getElementById('sync-dot');

    var color = '#30d158';
    var glow = 'rgba(48, 209, 88, 0.7)';
    var label = 'En línea';

    if (state === 'offline' || global.navigator.onLine === false) {
      color = '#ff453a';
      glow = 'rgba(255, 69, 58, 0.75)';
      label = 'Sin conexión';
    } else if (state === 'reconnecting') {
      color = '#ff9f0a';
      glow = 'rgba(255, 159, 10, 0.7)';
      label = 'Reconectando...';
    }

    if (dot) {
      dot.style.backgroundColor = color;
      dot.style.boxShadow = '0 0 8px ' + glow;
    }
    if (!isRemoteMode && elNetworkStatus) {
      elNetworkStatus.textContent = label;
    }
  }

  var SYNC_BASE_URL = 'https://ntfy.envs.net';

  function sendSyncPayload(payload) {
    if (!activeRoomId) return Promise.resolve();
    payload.sender = myClientId;
    payload.ts = Date.now();
    var encryptedBody = Crypto.encryptPayload(activeRoomId, payload);
    return fetch(SYNC_BASE_URL + '/' + encodeURIComponent(getTopicName()), {
      method: 'POST',
      body: encryptedBody
    }).catch(function(err) {
      console.error('Sync POST error:', err);
    });
  }

  function setRemoteStatusPreview(titleText, statusText) {
    if (titleText && elRemoteTrackTitle) {
      elRemoteTrackTitle.textContent = titleText;
    }
    if (statusText && elRemoteTrackStatus) {
      elRemoteTrackStatus.textContent = statusText;
      elRemoteTrackStatus.style.color = '#64d2ff';
    }
  }

  function publishState() {
    if (isRemoteMode) return;
    var driveTrack = SmartWall.Drive ? SmartWall.Drive.getCurrentTrack() : null;
    var jfTrack = SmartWall.Jellyfin ? SmartWall.Jellyfin.getCurrentTrack() : null;
    var isDrive = audioMode === 'drive' && Boolean(driveTrack);
    var isJf = audioMode === 'jellyfin' && Boolean(jfTrack);

    var sName = currentStation.name;
    var sSub = currentStation.dial + ' · ' + currentStation.sub;
    if (isDrive) {
      sName = driveTrack.title;
      sSub = SmartWall.Drive.getSubtitle();
    } else if (isJf) {
      sName = jfTrack.name;
      sSub = SmartWall.Jellyfin.getSubtitle();
    }

    sendSyncPayload({
      type: 'state',
      audioMode: audioMode,
      stationId: currentStationId,
      stationName: sName,
      stationSub: sSub,
      driveTrackId: driveTrack ? driveTrack.id : '',
      drivePlaylistId: SmartWall.Drive ? SmartWall.Drive.getActivePlaylistId() : 'all',
      driveShuffle: SmartWall.Drive ? SmartWall.Drive.isShuffle() : false,
      hasDriveConfig: SmartWall.Drive ? SmartWall.Drive.hasConfig() : false,
      jfTrackId: jfTrack ? jfTrack.id : '',
      jfShuffle: SmartWall.Jellyfin ? SmartWall.Jellyfin.isShuffle() : false,
      hasJfAuth: SmartWall.Jellyfin ? SmartWall.Jellyfin.hasAuth() : false,
      recentIds: recentIds,
      isPlaying: playingState,
      status: lastStatusText,
      devices: getDevicesStateMap(),
      timers: SmartWall.Timer ? SmartWall.Timer.getSyncState() : [],
      alarms: SmartWall.Alarm ? SmartWall.Alarm.getSyncState() : null
    });
  }

  function handleIncomingCommand(msg) {
    if (!msg || !msg.action) return;

    if (msg.action === 'get_state') {
      publishState();
    } else if (msg.action === 'get_drive_config' && SmartWall.Drive) {
      if (SmartWall.Drive.hasConfig()) {
        var cfg = SmartWall.Drive.getConfig();
        sendSyncPayload({
          type: 'drive_config',
          folderId: cfg.folderId,
          apiKey: cfg.apiKey
        });
      }
    } else if (msg.action === 'set_drive_config' && msg.folderId && msg.apiKey && SmartWall.Drive) {
      SmartWall.Drive.scanLibrary(msg.folderId, msg.apiKey, function() {
        publishState();
      });
    } else if (msg.action === 'rescan_drive' && SmartWall.Drive) {
      if (SmartWall.Drive.hasConfig()) {
        var c = SmartWall.Drive.getConfig();
        SmartWall.Drive.scanLibrary(c.folderId, c.apiKey);
      }
    } else if (msg.action === 'play_drive_track' && msg.trackId && SmartWall.Drive) {
      SmartWall.Drive.playTrackById(msg.trackId, msg.playlistId || 'all', {
        trackTitle: msg.trackTitle,
        playlistName: msg.playlistName
      }, true);
    } else if (msg.action === 'play_drive_playlist' && SmartWall.Drive) {
      SmartWall.Drive.playPlaylist(
        msg.playlistId || 'all',
        typeof msg.shuffle === 'boolean' ? msg.shuffle : SmartWall.Drive.isShuffle(),
        true
      );
    } else if (msg.action === 'drive_next' && SmartWall.Drive) {
      SmartWall.Drive.playNext(true);
    } else if (msg.action === 'drive_prev' && SmartWall.Drive) {
      SmartWall.Drive.playPrev(true);
    } else if (msg.action === 'drive_toggle_shuffle' && SmartWall.Drive) {
      SmartWall.Drive.toggleShuffle();
    } else if (msg.action === 'get_jf_auth' && SmartWall.Jellyfin) {
      if (SmartWall.Jellyfin.hasAuth()) {
        sendSyncPayload({ type: 'jf_auth', auth: SmartWall.Jellyfin.getAuth() });
      }
    } else if (msg.action === 'set_jf_auth' && msg.auth && msg.auth.token && SmartWall.Jellyfin) {
      SmartWall.Jellyfin.applyRemoteAuth(msg.auth, false);
      publishState();
    } else if (msg.action === 'jf_play_track' && msg.trackId && SmartWall.Jellyfin) {
      var fbTrack = {
        id: msg.trackId,
        name: msg.title || 'Canción Jellyfin',
        artist: msg.artist || 'Jellyfin',
        album: msg.album || '',
        albumId: msg.albumId || msg.trackId,
        runTimeTicks: msg.runTimeTicks || 0
      };
      SmartWall.Jellyfin.fetchQueueForRemoteCommand(
        msg.contextType || 'songs',
        msg.contextId || '',
        fbTrack,
        msg.trackId,
        SmartWall.Jellyfin.isShuffle()
      );
    } else if (msg.action === 'jf_play_playlist' && SmartWall.Jellyfin) {
      var shuf = typeof msg.shuffle === 'boolean' ? msg.shuffle : SmartWall.Jellyfin.isShuffle();
      SmartWall.Jellyfin.fetchQueueForRemoteCommand(msg.contextType || 'songs', msg.contextId || '', null, null, shuf);
    } else if (msg.action === 'jf_play_video' && msg.itemId && SmartWall.Jellyfin) {
      SmartWall.Jellyfin.playVideoByItemId(msg.itemId);
    } else if (msg.action === 'jf_next' && SmartWall.Jellyfin) {
      SmartWall.Jellyfin.playNext(true);
    } else if (msg.action === 'jf_prev' && SmartWall.Jellyfin) {
      SmartWall.Jellyfin.playPrev(true);
    } else if (msg.action === 'jf_toggle_shuffle' && SmartWall.Jellyfin) {
      SmartWall.Jellyfin.toggleShuffle();
    } else if (msg.action === 'play_station' && msg.stationId) {
      radioReconnectAttempts = 0;
      if (selectStationById(msg.stationId, true)) {
        startRadioStream(true);
      }
    } else if (msg.action === 'toggle_play') {
      if (playingState) {
        pauseBackgroundAudio();
      } else {
        resumeOrStartAudio(true);
      }
    } else if (msg.action === 'play') {
      resumeOrStartAudio(true);
    } else if (msg.action === 'pause') {
      pauseBackgroundAudio();
    } else if (msg.action === 'toggle_device' && msg.deviceId) {
      var currentMap = getDevicesStateMap();
      setDeviceState(msg.deviceId, !currentMap[msg.deviceId]);
      publishState();
    } else if (msg.action === 'reload') {
      global.location.reload();
    } else if (msg.action === 'timer_start' && msg.seconds > 0 && SmartWall.Timer) {
      SmartWall.Timer.startTimer(msg.seconds, msg.label || '', msg.preset || 0);
    } else if (msg.action === 'timer_toggle' && SmartWall.Timer) {
      SmartWall.Timer.toggleTimerPause(msg.id || '');
    } else if (msg.action === 'timer_reset' && SmartWall.Timer) {
      SmartWall.Timer.resetTimer(msg.id || '');
    } else if (msg.action === 'alarm_add' && SmartWall.Alarm) {
      SmartWall.Alarm.add(msg.h, msg.m, msg.label || '', msg.repeat);
    } else if (msg.action === 'alarm_toggle' && msg.id && SmartWall.Alarm) {
      SmartWall.Alarm.toggle(String(msg.id));
    } else if (msg.action === 'alarm_del' && msg.id && SmartWall.Alarm) {
      SmartWall.Alarm.remove(String(msg.id));
    } else if (msg.action === 'alarm_stop' && SmartWall.Alarm) {
      SmartWall.Alarm.stop();
    } else if (msg.action === 'alarm_snooze' && SmartWall.Alarm) {
      SmartWall.Alarm.snooze();
    }
  }

  function renderRemoteRecents(idsList, activeId) {
    if (!elRemoteRecentGrid) return;
    var list = Array.isArray(idsList) && idsList.length > 0 ? idsList : recentIds;
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var st = STATIONS_MAP[list[i]];
      if (!st) continue;
      var activeCls = st.id === activeId ? ' active' : '';
      html += '<button class="recent-radio-tile' + activeCls + '" data-id="' + escapeHtml(st.id) + '" type="button">' +
        '<span class="mini-badge" style="background:' + escapeHtml(st.color) + ';">' + escapeHtml(st.mono) + '</span>' +
        '<div class="mini-meta">' +
          '<div class="mini-name">' + escapeHtml(st.name) + '</div>' +
          '<div class="mini-dial">' + escapeHtml(st.dial + ' · ' + st.sub) + '</div>' +
        '</div>' +
      '</button>';
    }
    elRemoteRecentGrid.innerHTML = html;

    var tiles = elRemoteRecentGrid.querySelectorAll('.recent-radio-tile');
    for (var k = 0; k < tiles.length; k++) {
      (function(tile) {
        tile.addEventListener('click', function() {
          var sid = tile.getAttribute('data-id');
          var st = STATIONS_MAP[sid];
          if (st) {
            setRemoteStatusPreview(st.name, 'Enviando orden al iPad...');
          }
          sendSyncPayload({ type: 'cmd', action: 'play_station', stationId: sid });
        });
      })(tiles[k]);
    }
  }

  function updateRemoteTransportButtons() {
    var showSkip = remoteHostAudioMode === 'drive' || remoteHostAudioMode === 'jellyfin';
    if (elRemotePrevBtn) elRemotePrevBtn.style.display = showSkip ? 'inline-flex' : 'none';
    if (elRemoteNextBtn) elRemoteNextBtn.style.display = showSkip ? 'inline-flex' : 'none';
    if (elRemoteShuffleBtn) {
      elRemoteShuffleBtn.style.display = showSkip ? 'block' : 'none';
      var isShuf = remoteHostAudioMode === 'jellyfin'
        ? (SmartWall.Jellyfin ? SmartWall.Jellyfin.isShuffle() : false)
        : (SmartWall.Drive ? SmartWall.Drive.isShuffle() : false);
      elRemoteShuffleBtn.textContent = isShuf ? '🔀 Aleatorio: Activado' : '🔀 Aleatorio: Desactivado';
      elRemoteShuffleBtn.classList.toggle('active', isShuf);
    }
  }

  function applyStateToRemoteUI(state) {
    if (!state) return;
    remoteHostAudioMode = state.audioMode || 'radio';
    var isDrive = remoteHostAudioMode === 'drive';
    var isJf = remoteHostAudioMode === 'jellyfin';

    if (typeof state.driveShuffle === 'boolean' && SmartWall.Drive) {
      SmartWall.Drive.setShuffleFromRemoteState(state.driveShuffle);
    }
    if (typeof state.jfShuffle === 'boolean' && SmartWall.Jellyfin) {
      SmartWall.Jellyfin.setShuffleFromRemoteState(state.jfShuffle);
    }
    updateRemoteTransportButtons();

    if (state.driveTrackId && SmartWall.Drive) {
      SmartWall.Drive.syncCurrentTrackById(state.driveTrackId);
    }
    if (state.hasDriveConfig && SmartWall.Drive && !SmartWall.Drive.hasConfig()) {
      sendSyncPayload({ type: 'cmd', action: 'get_drive_config' });
    }
    if (state.hasJfAuth && SmartWall.Jellyfin) {
      SmartWall.Jellyfin.requestRemoteAuthIfNeeded();
    }

    if (state.stationId && STATIONS_MAP[state.stationId]) {
      currentStationId = state.stationId;
    }
    if (Array.isArray(state.recentIds) && state.recentIds.length > 0) {
      recentIds = state.recentIds;
    }
    if (state.stationName && elRemoteTrackTitle) {
      elRemoteTrackTitle.textContent = state.stationName;
    }
    if (state.status && elRemoteTrackStatus) {
      elRemoteTrackStatus.textContent = state.status + (state.stationSub ? ' · ' + state.stationSub : '');
      elRemoteTrackStatus.style.color = state.isPlaying ? '#30d158' : '#ffd60a';
    }
    if (elRemotePlayBtn && elRemotePlayLabel) {
      if (state.isPlaying) {
        elRemotePlayBtn.classList.add('playing');
        elRemotePlayLabel.textContent = 'Pausar en iPad';
      } else {
        elRemotePlayBtn.classList.remove('playing');
        elRemotePlayLabel.textContent = 'Reproducir en iPad';
      }
    }

    renderRemoteRecents(recentIds, (isDrive || isJf) ? '' : currentStationId);

    if (state.devices) {
      for (var i = 0; i < remoteDeviceTiles.length; i++) {
        var tile = remoteDeviceTiles[i];
        var devId = tile.getAttribute('data-device');
        var isOn = Boolean(state.devices[devId]);
        tile.classList.toggle('on', isOn);
        tile.setAttribute('aria-pressed', isOn ? 'true' : 'false');
        var stEl = tile.querySelector('.home-tile-state');
        if (stEl) {
          stEl.textContent = getTileStateLabel(tile, isOn);
        }
      }
    }

    if (state.timers && SmartWall.Timer) {
      SmartWall.Timer.applyRemoteState(state.timers);
    }
    if (state.alarms && SmartWall.Alarm) {
      SmartWall.Alarm.applyRemoteState(state.alarms);
    }
  }

  function connectSync() {
    if (syncEventSource) {
      try { syncEventSource.close(); } catch (e) {}
      syncEventSource = null;
    }

    if (typeof EventSource === 'undefined') return;
    if (global.navigator.onLine === false) {
      setSyncIndicator('offline');
      return;
    }

    var sseUrl = SYNC_BASE_URL + '/' + encodeURIComponent(getTopicName()) + '/sse';
    syncEventSource = new EventSource(sseUrl);

    syncEventSource.onopen = function() {
      setSyncIndicator('online');
      if (isRemoteMode) {
        sendSyncPayload({ type: 'cmd', action: 'get_state' });
      }
    };

    syncEventSource.onerror = function() {
      setSyncIndicator(global.navigator.onLine === false ? 'offline' : 'reconnecting');
    };

    syncEventSource.onmessage = function(event) {
      try {
        var wrapper = JSON.parse(event.data);
        if (!wrapper || !wrapper.message) return;
        var msg = Crypto.decryptPayload(activeRoomId, wrapper.message);
        if (!msg || msg.sender === myClientId) return;

        if (!isRemoteMode && msg.type === 'cmd') {
          handleIncomingCommand(msg);
        } else if (isRemoteMode && msg.type === 'state') {
          applyStateToRemoteUI(msg);
        } else if (isRemoteMode && msg.type === 'drive_config' && msg.folderId && msg.apiKey && SmartWall.Drive) {
          SmartWall.Drive.applyRemoteConfig(msg.folderId, msg.apiKey);
        } else if (isRemoteMode && msg.type === 'jf_auth' && msg.auth && msg.auth.token && SmartWall.Jellyfin) {
          SmartWall.Jellyfin.applyRemoteAuth(msg.auth, true);
        }
      } catch (e) {}
    };
  }

  setInterval(function() {
    if (!syncEventSource || syncEventSource.readyState === 2) {
      connectSync();
    }
  }, 20000);

  global.addEventListener('online', function() {
    setSyncIndicator('reconnecting');
    connectSync();
    if (!isRemoteMode && audioMode === 'radio' && radioDesiredPlaying && !playingState) {
      radioReconnectAttempts = 0;
      startRadioStream(true);
    }
  });

  global.addEventListener('offline', function() {
    setSyncIndicator('offline');
  });

  // ==========================================
  // 7. INICIALIZACIÓN DE MÓDULOS SATÉLITE
  // ==========================================
  var coreApi = {
    isRemoteMode: function() { return isRemoteMode; },
    isPlaying: function() { return playingState; },
    getAudioMode: function() { return audioMode; },
    getAudioElement: function() { return radioAudio; },
    markAudioUnlocked: function() { audioUnlocked = true; },
    setAudioModeUI: setAudioModeUI,
    setNowPlayingMeta: setNowPlayingMeta,
    updateTrackSubtitle: function(sub) { if (trackArtist) trackArtist.textContent = sub; },
    setPlayingState: setPlayingState,
    playAudioUrl: playAudioUrl,
    pauseBackgroundAudio: pauseBackgroundAudio,
    publishState: publishState,
    sendSyncPayload: sendSyncPayload,
    setRemoteStatusPreview: setRemoteStatusPreview,
    updateRemoteTransportButtons: updateRemoteTransportButtons
  };

  if (SmartWall.Weather) {
    SmartWall.Weather.init({ isRemoteMode: coreApi.isRemoteMode });
  }
  if (SmartWall.Timer) {
    SmartWall.Timer.init({
      isRemoteMode: coreApi.isRemoteMode,
      publishState: publishState,
      sendCommand: sendSyncPayload
    });
  }
  if (SmartWall.Alarm) {
    SmartWall.Alarm.init({
      isRemoteMode: coreApi.isRemoteMode,
      publishState: publishState,
      sendCommand: sendSyncPayload
    });
  }
  if (SmartWall.Watchdog) {
    SmartWall.Watchdog.init({
      isBusy: function() {
        if (!isRemoteMode && playingState) return true;
        if (!isRemoteMode && audioMode === 'radio' && radioDesiredPlaying) return true;
        if (SmartWall.Timer && SmartWall.Timer.isBusy()) return true;
        if (SmartWall.Alarm && SmartWall.Alarm.isBusy()) return true;
        return false;
      }
    });
  }
  if (SmartWall.Drive) {
    SmartWall.Drive.init(coreApi);
  }
  if (SmartWall.Jellyfin) {
    SmartWall.Jellyfin.init(coreApi);
  }

  // ==========================================
  // 8. MODO CONTROL REMOTO & MODALES
  // ==========================================
  function enterRemoteMode(roomCode) {
    isRemoteMode = true;
    activeRoomId = Crypto.sanitizeRoomCode(roomCode) || hostRoomId;
    try { localStorage.setItem('smartwall_remote_room', activeRoomId); } catch (e) {}

    document.body.classList.add('is-remote');
    document.body.classList.remove('night-mode');
    elDashboardView.style.display = 'none';
    elRemoteView.style.display = 'flex';
    elRemoteRoomLabel.textContent = Crypto.formatRoomCodeDisplay(activeRoomId);
    elRemoteTrackTitle.textContent = 'Conectando...';
    elRemoteTrackStatus.textContent = 'Buscando estado cifrado del iPad';
    renderRemoteRecents(recentIds, currentStationId);

    connectSync();
  }

  function exitRemoteMode() {
    isRemoteMode = false;
    activeRoomId = hostRoomId;
    document.body.classList.remove('is-remote');
    applyNightModeVisual(localStorage.getItem('device_modo-noche') === 'true');
    elRemoteView.style.display = 'none';
    elDashboardView.style.display = 'flex';
    updateClock();
    if (SmartWall.Timer) SmartWall.Timer.restoreLocal();
    if (SmartWall.Alarm) SmartWall.Alarm.restoreLocal();
    if (SmartWall.Weather) SmartWall.Weather.fetchWeather();
    connectSync();
  }

  if (elRemotePlayBtn) {
    elRemotePlayBtn.addEventListener('click', function() {
      elRemoteTrackStatus.textContent = 'Enviando orden al iPad...';
      sendSyncPayload({ type: 'cmd', action: 'toggle_play' });
    });
  }

  if (elRemotePrevBtn) {
    elRemotePrevBtn.addEventListener('click', function() {
      elRemoteTrackStatus.textContent = 'Canción anterior...';
      sendSyncPayload({ type: 'cmd', action: remoteHostAudioMode === 'jellyfin' ? 'jf_prev' : 'drive_prev' });
    });
  }

  if (elRemoteNextBtn) {
    elRemoteNextBtn.addEventListener('click', function() {
      elRemoteTrackStatus.textContent = 'Siguiente canción...';
      sendSyncPayload({ type: 'cmd', action: remoteHostAudioMode === 'jellyfin' ? 'jf_next' : 'drive_next' });
    });
  }

  if (elRemoteShuffleBtn) {
    elRemoteShuffleBtn.addEventListener('click', function() {
      elRemoteTrackStatus.textContent = 'Cambiando modo aleatorio...';
      sendSyncPayload({ type: 'cmd', action: remoteHostAudioMode === 'jellyfin' ? 'jf_toggle_shuffle' : 'drive_toggle_shuffle' });
    });
  }

  for (var rdt = 0; rdt < remoteDeviceTiles.length; rdt++) {
    (function(tile) {
      tile.addEventListener('click', function() {
        var devId = tile.getAttribute('data-device');
        sendSyncPayload({ type: 'cmd', action: 'toggle_device', deviceId: devId });
      });
    })(remoteDeviceTiles[rdt]);
  }

  document.getElementById('btn-remote-refresh').addEventListener('click', function() {
    elRemoteTrackStatus.textContent = 'Solicitando estado...';
    sendSyncPayload({ type: 'cmd', action: 'get_state' });
  });

  document.getElementById('btn-remote-reload-ipad').addEventListener('click', function() {
    elRemoteTrackStatus.textContent = 'Reiniciando pantalla del iPad...';
    sendSyncPayload({ type: 'cmd', action: 'reload' });
  });

  document.getElementById('btn-exit-remote').addEventListener('click', function() {
    if (global.history && global.history.replaceState) {
      global.history.replaceState({}, document.title, global.location.pathname);
    }
    exitRemoteMode();
  });

  // Modal Smart Connect con QR SVG 100% local + input integrado sin window.prompt()
  var modalConnect = document.getElementById('modal-connect');
  var btnConnect = document.getElementById('btn-connect');
  var elConnectRoomCode = document.getElementById('connect-room-code');
  var elConnectUrlText = document.getElementById('connect-url-text');
  var elConnectQrImg = document.getElementById('connect-qr-img');
  var elConnectRemoteBox = document.getElementById('connect-remote-inline');
  var inputRemoteRoomCode = document.getElementById('input-remote-room-code');
  var btnConfirmRemoteRoom = document.getElementById('btn-confirm-remote-room');

  function updateConnectModalInfo() {
    var baseUrl = global.location.origin + global.location.pathname;
    var remoteUrl = baseUrl + '#control=' + encodeURIComponent(hostRoomId);
    if (elConnectRoomCode) elConnectRoomCode.textContent = Crypto.formatRoomCodeDisplay(hostRoomId);
    if (elConnectUrlText) elConnectUrlText.textContent = remoteUrl;
    if (elConnectQrImg && SmartWall.QR) {
      elConnectQrImg.src = SmartWall.QR.toSvgDataUrl(remoteUrl, 150);
    }
  }

  if (btnConnect) {
    btnConnect.addEventListener('click', function() {
      updateConnectModalInfo();
      if (elConnectRemoteBox) elConnectRemoteBox.style.display = 'none';
      modalConnect.style.display = 'flex';
    });
  }

  document.getElementById('btn-new-room-code').addEventListener('click', function() {
    hostRoomId = Crypto.generateRoomCode(10);
    try { localStorage.setItem('smartwall_room_id', hostRoomId); } catch (e) {}
    activeRoomId = hostRoomId;
    updateConnectModalInfo();
    connectSync();
  });

  document.getElementById('btn-switch-to-remote').addEventListener('click', function() {
    if (!elConnectRemoteBox) return;
    var isHidden = elConnectRemoteBox.style.display === 'none';
    elConnectRemoteBox.style.display = isHidden ? 'flex' : 'none';
    if (isHidden && inputRemoteRoomCode) {
      var savedRemote = localStorage.getItem('smartwall_remote_room') || hostRoomId;
      inputRemoteRoomCode.value = Crypto.formatRoomCodeDisplay(savedRemote);
      inputRemoteRoomCode.focus();
      inputRemoteRoomCode.select();
    }
  });

  function submitInlineRemoteRoom() {
    if (!inputRemoteRoomCode) return;
    var clean = Crypto.sanitizeRoomCode(inputRemoteRoomCode.value);
    if (!clean) return;
    modalConnect.style.display = 'none';
    if (global.history && global.history.replaceState) {
      global.history.replaceState({}, document.title, global.location.pathname + '#control=' + encodeURIComponent(clean));
    }
    enterRemoteMode(clean);
  }

  if (btnConfirmRemoteRoom) {
    btnConfirmRemoteRoom.addEventListener('click', submitInlineRemoteRoom);
  }
  if (inputRemoteRoomCode) {
    inputRemoteRoomCode.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') submitInlineRemoteRoom();
    });
  }

  var closeBtns = document.querySelectorAll('.modal-close');
  for (var cb = 0; cb < closeBtns.length; cb++) {
    (function(btn) {
      btn.addEventListener('click', function() {
        var targetId = btn.getAttribute('data-close');
        var modal = document.getElementById(targetId);
        if (modal) modal.style.display = 'none';
      });
    })(closeBtns[cb]);
  }

  var allModals = [
    modalRadios,
    modalConnect,
    document.getElementById('modal-drive'),
    document.getElementById('modal-jellyfin'),
    document.getElementById('modal-timer'),
    document.getElementById('modal-alarm')
  ];
  for (var mi = 0; mi < allModals.length; mi++) {
    (function(modal) {
      if (!modal) return;
      modal.addEventListener('click', function(e) {
        if (e.target === modal) {
          modal.style.display = 'none';
        }
      });
    })(allModals[mi]);
  }

  // ==========================================
  // 9. BOTÓN RECARGAR & PANTALLA COMPLETA
  // ==========================================
  var btnReload = document.getElementById('btn-reload');
  if (btnReload) {
    btnReload.addEventListener('click', function() {
      global.location.reload();
    });
  }

  var btnFullscreen = document.getElementById('btn-fullscreen');
  if (btnFullscreen) {
    btnFullscreen.addEventListener('click', function() {
      var isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      if (!isFs) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen();
        } else if (document.documentElement.webkitRequestFullscreen) {
          document.documentElement.webkitRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      }
    });
  }

  global.addEventListener('hashchange', function() {
    var code = Crypto.sanitizeRoomCode(parseParamFromString(global.location.hash, 'control'));
    if (code) {
      enterRemoteMode(code);
    } else if (isRemoteMode) {
      exitRemoteMode();
    }
  });

  if (isRemoteMode) {
    enterRemoteMode(activeRoomId);
  } else {
    connectSync();
  }
})(window);
