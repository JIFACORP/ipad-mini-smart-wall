// SMART WALL · MI MÚSICA GOOGLE DRIVE (PLAYLISTS & MP3/M4A)
// Compatible con Safari iOS 12.5.7

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  var core = null;

  var driveConfig = { folderId: '', apiKey: '' };
  var drivePlaylists = [];
  var driveTracks = [];
  var driveTracksMap = {};
  var activeDrivePlaylistId = 'all';
  var driveQueue = [];
  var driveQueueIndex = 0;
  var currentDriveTrack = null;
  var driveShuffle = false;
  var driveTriedFallback = false;

  var modalDrive = null;
  var elDriveSetupBox = null;
  var elDriveLibraryBox = null;
  var inputDriveFolder = null;
  var inputDriveApiKey = null;
  var btnDriveSave = null;
  var btnDriveToggleSetup = null;
  var elDriveSetupMsg = null;
  var elDrivePlaylistsBar = null;
  var elDriveTracksList = null;
  var elDriveCountLabel = null;
  var btnDrivePlayAll = null;
  var btnDriveShuffle = null;
  var btnDriveRescan = null;

  function extractDriveFolderId(raw) {
    var str = String(raw || '').trim();
    if (!str) return '';
    var mFolder = str.match(/\/folders\/([a-zA-Z0-9_-]{10,})/);
    if (mFolder && mFolder[1]) return mFolder[1];
    var mId = str.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
    if (mId && mId[1]) return mId[1];
    if (/^[a-zA-Z0-9_-]{10,}$/.test(str)) return str;
    return '';
  }

  function isAudioDriveFile(file) {
    if (!file || !file.name) return false;
    var mime = String(file.mimeType || '').toLowerCase();
    var name = String(file.name || '').toLowerCase();
    if (mime === 'application/vnd.google-apps.folder') return false;
    if (mime.indexOf('audio/') === 0) return true;
    return /\.(mp3|m4a|aac|wav)$/i.test(name);
  }

  function cleanTrackTitle(filename) {
    return String(filename || '').replace(/\.(mp3|m4a|aac|wav)$/i, '').trim();
  }

  function rebuildDriveTracksMap() {
    driveTracksMap = {};
    for (var i = 0; i < driveTracks.length; i++) {
      driveTracksMap[driveTracks[i].id] = driveTracks[i];
    }
  }

  function loadSavedDriveState() {
    try {
      driveShuffle = localStorage.getItem('smartwall_drive_shuffle') === 'true';
      var cfg = JSON.parse(localStorage.getItem('smartwall_drive_config') || 'null');
      if (cfg && cfg.folderId && cfg.apiKey) {
        driveConfig = { folderId: cfg.folderId, apiKey: cfg.apiKey };
        if (inputDriveFolder) inputDriveFolder.value = cfg.folderId;
        if (inputDriveApiKey) inputDriveApiKey.value = cfg.apiKey;
      }
      var cache = JSON.parse(localStorage.getItem('smartwall_drive_cache') || 'null');
      if (cache && Array.isArray(cache.tracks) && cache.tracks.length > 0) {
        drivePlaylists = Array.isArray(cache.playlists) ? cache.playlists : [{ id: 'all', name: 'Todas' }];
        driveTracks = cache.tracks;
        rebuildDriveTracksMap();
      }
    } catch (e) {}
  }

  function updateShuffleButtonsUI() {
    if (btnDriveShuffle) {
      btnDriveShuffle.textContent = driveShuffle ? '🔀 Aleatorio: ON' : '🔀 Aleatorio: OFF';
      btnDriveShuffle.classList.toggle('active', driveShuffle);
    }
    if (core && typeof core.updateRemoteTransportButtons === 'function') {
      core.updateRemoteTransportButtons();
    }
  }

  function fetchDriveChildren(folderId, apiKey) {
    var q = "'" + folderId + "' in parents and trashed = false";
    var url = 'https://www.googleapis.com/drive/v3/files?q=' + encodeURIComponent(q) +
      '&fields=files(id,name,mimeType)&pageSize=1000&orderBy=name&key=' + encodeURIComponent(apiKey);

    return fetch(url).then(function(res) {
      return res.json().then(function(data) {
        if (!res.ok || (data && data.error)) {
          var reason = (data && data.error && data.error.message) ? data.error.message : ('HTTP ' + res.status);
          throw new Error(reason);
        }
        return (data && Array.isArray(data.files)) ? data.files : [];
      });
    });
  }

  function scanGoogleDriveLibrary(folderId, apiKey, onComplete) {
    if (!folderId || !apiKey) {
      if (onComplete) onComplete(new Error('Falta carpeta o API Key'));
      return;
    }

    if (elDriveSetupMsg) {
      elDriveSetupMsg.textContent = 'Escaneando carpetas y canciones en Google Drive...';
      elDriveSetupMsg.style.color = '#64d2ff';
    }

    fetchDriveChildren(folderId, apiKey)
      .then(function(items) {
        var rootAudios = [];
        var subfolders = [];

        for (var i = 0; i < items.length; i++) {
          var it = items[i];
          if (it.mimeType === 'application/vnd.google-apps.folder') {
            if (subfolders.length < 20) subfolders.push(it);
          } else if (isAudioDriveFile(it)) {
            rootAudios.push(it);
          }
        }

        var subPromises = subfolders.map(function(folder) {
          return fetchDriveChildren(folder.id, apiKey)
            .then(function(subItems) {
              return { folder: folder, audios: subItems.filter(isAudioDriveFile) };
            })
            .catch(function() {
              return { folder: folder, audios: [] };
            });
        });

        return Promise.all(subPromises).then(function(subResults) {
          var playlists = [{ id: 'all', name: 'Todas' }];
          var allTracks = [];

          if (rootAudios.length > 0) {
            var rootPlName = subfolders.length > 0 ? 'Carpeta Principal' : 'Mi Música';
            if (subfolders.length > 0) {
              playlists.push({ id: 'root', name: 'Principal' });
            }
            for (var r = 0; r < rootAudios.length; r++) {
              allTracks.push({
                id: rootAudios[r].id,
                title: cleanTrackTitle(rootAudios[r].name),
                playlistId: subfolders.length > 0 ? 'root' : 'all',
                playlistName: rootPlName
              });
            }
          }

          for (var s = 0; s < subResults.length; s++) {
            var res = subResults[s];
            if (res.audios.length > 0) {
              playlists.push({ id: res.folder.id, name: res.folder.name });
              for (var a = 0; a < res.audios.length; a++) {
                allTracks.push({
                  id: res.audios[a].id,
                  title: cleanTrackTitle(res.audios[a].name),
                  playlistId: res.folder.id,
                  playlistName: res.folder.name
                });
              }
            }
          }

          driveConfig = { folderId: folderId, apiKey: apiKey };
          drivePlaylists = playlists;
          driveTracks = allTracks;
          rebuildDriveTracksMap();

          try {
            localStorage.setItem('smartwall_drive_config', JSON.stringify(driveConfig));
            localStorage.setItem('smartwall_drive_cache', JSON.stringify({
              playlists: drivePlaylists,
              tracks: driveTracks
            }));
          } catch (e) {}

          if (activeDrivePlaylistId !== 'all') {
            var stillExists = drivePlaylists.some(function(p) { return p.id === activeDrivePlaylistId; });
            if (!stillExists) activeDrivePlaylistId = 'all';
          }

          if (elDriveSetupMsg) {
            if (allTracks.length > 0) {
              elDriveSetupMsg.textContent = '✓ ' + allTracks.length + ' canciones cargadas';
              elDriveSetupMsg.style.color = '#30d158';
            } else {
              elDriveSetupMsg.textContent = 'Carpeta conectada, pero no se encontraron archivos .mp3 o .m4a públicos.';
              elDriveSetupMsg.style.color = '#ffd60a';
            }
          }

          renderDriveModalUI(allTracks.length === 0);
          if (onComplete) onComplete(null, allTracks);
        });
      })
      .catch(function(err) {
        console.error('Drive scan error:', err);
        if (elDriveSetupMsg) {
          elDriveSetupMsg.textContent = 'Error: Verifica que la carpeta sea pública y la API Key tenga Google Drive API activa (' + err.message + ')';
          elDriveSetupMsg.style.color = '#ff453a';
        }
        if (onComplete) onComplete(err);
      });
  }

  function getTracksForPlaylist(playlistId) {
    if (!playlistId || playlistId === 'all') return driveTracks.slice();
    return driveTracks.filter(function(t) { return t.playlistId === playlistId; });
  }

  function buildDriveQueue(playlistId, startTrackId, useShuffle) {
    var base = getTracksForPlaylist(playlistId);
    if (base.length === 0) {
      driveQueue = [];
      driveQueueIndex = 0;
      return;
    }

    if (useShuffle) {
      if (startTrackId) {
        var first = base.filter(function(t) { return t.id === startTrackId; });
        var rest = SmartWall.Utils.shuffleArray(base.filter(function(t) { return t.id !== startTrackId; }));
        driveQueue = first.concat(rest);
        driveQueueIndex = 0;
      } else {
        driveQueue = SmartWall.Utils.shuffleArray(base);
        driveQueueIndex = 0;
      }
    } else {
      driveQueue = base;
      var idx = 0;
      if (startTrackId) {
        for (var i = 0; i < driveQueue.length; i++) {
          if (driveQueue[i].id === startTrackId) {
            idx = i;
            break;
          }
        }
      }
      driveQueueIndex = idx;
    }
  }

  function getDriveSubtitle() {
    if (!currentDriveTrack) return 'Google Drive';
    var folderLabel = currentDriveTrack.playlistName || 'Mi Música';
    var pos = driveQueue.length > 0 ? (' · ' + (driveQueueIndex + 1) + ' de ' + driveQueue.length) : '';
    return '📁 ' + folderLabel + pos;
  }

  function getLiveLabel() {
    return driveShuffle ? '● DRIVE · ALEATORIO' : '● MI MÚSICA · DRIVE';
  }

  function startDriveTrackStream(track, fromRemote) {
    if (!track || !driveConfig.apiKey || !core) return;

    currentDriveTrack = track;
    driveTriedFallback = false;
    core.setAudioModeUI('drive');
    core.setNowPlayingMeta({
      title: track.title,
      artist: getDriveSubtitle(),
      coverUrl: null,
      monogram: '🎵',
      background: 'linear-gradient(135deg, #1db954 0%, #0a84ff 125%)'
    });
    renderDriveTracksList();

    var streamUrl = 'https://www.googleapis.com/drive/v3/files/' +
      encodeURIComponent(track.id) +
      '?alt=media&key=' + encodeURIComponent(driveConfig.apiKey);

    core.playAudioUrl(streamUrl, {
      fromRemote: fromRemote,
      connectingLabel: 'Cargando canción...',
      liveLabel: getLiveLabel(),
      errorLabel: 'Error · Toca Play'
    });
  }

  function playDriveTrackById(trackId, playlistId, fallbackMeta, fromRemote) {
    var targetPl = playlistId || activeDrivePlaylistId || 'all';
    activeDrivePlaylistId = targetPl;
    var track = driveTracksMap[trackId];

    if (!track && fallbackMeta && fallbackMeta.trackTitle) {
      track = {
        id: trackId,
        title: fallbackMeta.trackTitle,
        playlistId: targetPl,
        playlistName: fallbackMeta.playlistName || 'Google Drive'
      };
      driveTracks.push(track);
      driveTracksMap[trackId] = track;
      if (driveConfig.folderId && driveConfig.apiKey) {
        scanGoogleDriveLibrary(driveConfig.folderId, driveConfig.apiKey);
      }
    }

    if (!track) {
      if (driveConfig.folderId && driveConfig.apiKey) {
        scanGoogleDriveLibrary(driveConfig.folderId, driveConfig.apiKey, function(err) {
          if (!err && driveTracksMap[trackId]) {
            buildDriveQueue(targetPl, trackId, driveShuffle);
            startDriveTrackStream(driveTracksMap[trackId], fromRemote);
          }
        });
      }
      return;
    }

    buildDriveQueue(targetPl, track.id, driveShuffle);
    startDriveTrackStream(track, fromRemote);
  }

  function playDrivePlaylist(playlistId, forceShuffle, fromRemote) {
    if (typeof forceShuffle === 'boolean') {
      driveShuffle = forceShuffle;
      localStorage.setItem('smartwall_drive_shuffle', driveShuffle ? 'true' : 'false');
      updateShuffleButtonsUI();
    }
    activeDrivePlaylistId = playlistId || 'all';
    buildDriveQueue(activeDrivePlaylistId, null, driveShuffle);
    if (driveQueue.length === 0) return;
    startDriveTrackStream(driveQueue[0], fromRemote);
  }

  function playNextDriveTrack(fromRemote) {
    if (driveQueue.length === 0 && driveTracks.length > 0) {
      buildDriveQueue(activeDrivePlaylistId, null, driveShuffle);
    }
    if (driveQueue.length === 0) return;
    driveQueueIndex = (driveQueueIndex + 1) % driveQueue.length;
    startDriveTrackStream(driveQueue[driveQueueIndex], fromRemote);
  }

  function playPrevDriveTrack(fromRemote) {
    if (driveQueue.length === 0 && driveTracks.length > 0) {
      buildDriveQueue(activeDrivePlaylistId, null, driveShuffle);
    }
    if (driveQueue.length === 0) return;
    var audioEl = core ? core.getAudioElement() : null;
    if (audioEl && audioEl.currentTime && audioEl.currentTime > 4) {
      audioEl.currentTime = 0;
      return;
    }
    driveQueueIndex = (driveQueueIndex - 1 + driveQueue.length) % driveQueue.length;
    startDriveTrackStream(driveQueue[driveQueueIndex], fromRemote);
  }

  function toggleDriveShuffleState() {
    driveShuffle = !driveShuffle;
    localStorage.setItem('smartwall_drive_shuffle', driveShuffle ? 'true' : 'false');
    updateShuffleButtonsUI();
    if (currentDriveTrack) {
      buildDriveQueue(activeDrivePlaylistId, currentDriveTrack.id, driveShuffle);
      if (core && core.getAudioMode() === 'drive') {
        core.updateTrackSubtitle(getDriveSubtitle());
        if (core.isPlaying()) {
          core.setPlayingState(true, getLiveLabel());
        }
      }
    }
    if (core) core.publishState();
  }

  function handleAudioError() {
    if (!core) return false;
    var audioEl = core.getAudioElement();
    if (currentDriveTrack && !driveTriedFallback) {
      driveTriedFallback = true;
      audioEl.src = 'https://docs.google.com/uc?export=download&id=' + encodeURIComponent(currentDriveTrack.id);
      audioEl.load();
      var p = audioEl.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function() {
          core.setPlayingState(false, 'No disponible · Saltando...');
          core.publishState();
        });
      }
      return true;
    }
    if (driveQueue.length > 1) {
      core.setPlayingState(false, 'Saltando pista no compatible...');
      core.publishState();
      setTimeout(function() {
        if (core.getAudioMode() === 'drive') playNextDriveTrack(true);
      }, 1400);
      return true;
    }
    return false;
  }

  function renderDrivePlaylistsBar() {
    if (!elDrivePlaylistsBar) return;
    var esc = SmartWall.Utils.escapeHtml;
    var html = '';
    for (var i = 0; i < drivePlaylists.length; i++) {
      var pl = drivePlaylists[i];
      var count = pl.id === 'all' ? driveTracks.length : getTracksForPlaylist(pl.id).length;
      var activeCls = pl.id === activeDrivePlaylistId ? ' active' : '';
      var icon = pl.id === 'all' ? '🎵 ' : '📁 ';
      html += '<button class="filter-pill' + activeCls + '" data-pl="' + esc(pl.id) + '" type="button">' +
        icon + esc(pl.name) + ' (' + count + ')' +
      '</button>';
    }
    elDrivePlaylistsBar.innerHTML = html;

    var pills = elDrivePlaylistsBar.querySelectorAll('.filter-pill');
    for (var k = 0; k < pills.length; k++) {
      (function(pill) {
        pill.addEventListener('click', function() {
          activeDrivePlaylistId = pill.getAttribute('data-pl') || 'all';
          renderDrivePlaylistsBar();
          renderDriveTracksList();
        });
      })(pills[k]);
    }
  }

  function renderDriveTracksList() {
    if (!elDriveTracksList) return;
    var esc = SmartWall.Utils.escapeHtml;
    var list = getTracksForPlaylist(activeDrivePlaylistId);
    if (elDriveCountLabel) {
      elDriveCountLabel.textContent = list.length + (list.length === 1 ? ' canción' : ' canciones');
    }

    if (list.length === 0) {
      elDriveTracksList.innerHTML = '<div class="drive-empty-state">No hay archivos .mp3 o .m4a en esta carpeta. Sube canciones a tu Google Drive y toca "Actualizar".</div>';
      return;
    }

    var html = '';
    for (var i = 0; i < list.length; i++) {
      var tr = list[i];
      var isAct = (currentDriveTrack && currentDriveTrack.id === tr.id) ? ' active' : '';
      html += '<button class="drive-track-row' + isAct + '" data-track-id="' + esc(tr.id) + '" type="button">' +
        '<span class="drive-track-num">' + (isAct ? '▶' : (i + 1)) + '</span>' +
        '<div class="drive-track-meta">' +
          '<div class="drive-track-name">' + esc(tr.title) + '</div>' +
          '<div class="drive-track-folder">📁 ' + esc(tr.playlistName) + '</div>' +
        '</div>' +
      '</button>';
    }
    elDriveTracksList.innerHTML = html;

    var rows = elDriveTracksList.querySelectorAll('.drive-track-row');
    for (var r = 0; r < rows.length; r++) {
      (function(row) {
        row.addEventListener('click', function() {
          var tid = row.getAttribute('data-track-id');
          var trackObj = driveTracksMap[tid];
          if (modalDrive) modalDrive.style.display = 'none';

          if (core && core.isRemoteMode()) {
            if (trackObj) {
              core.setRemoteStatusPreview(trackObj.title, 'Reproduciendo desde Google Drive en el iPad...');
            }
            core.sendSyncPayload({
              type: 'cmd',
              action: 'play_drive_track',
              trackId: tid,
              playlistId: activeDrivePlaylistId,
              trackTitle: trackObj ? trackObj.title : '',
              playlistName: trackObj ? trackObj.playlistName : ''
            });
          } else {
            playDriveTrackById(tid, activeDrivePlaylistId, null, false);
          }
        });
      })(rows[r]);
    }
  }

  function renderDriveModalUI(forceShowSetup) {
    var hasConfig = Boolean(driveConfig.folderId && driveConfig.apiKey);
    if (elDriveSetupBox) {
      elDriveSetupBox.style.display = (!hasConfig || forceShowSetup) ? 'block' : 'none';
    }
    if (elDriveLibraryBox) {
      if (hasConfig) {
        elDriveLibraryBox.style.display = 'flex';
        renderDrivePlaylistsBar();
        renderDriveTracksList();
      } else {
        elDriveLibraryBox.style.display = 'none';
      }
    }
  }

  function openDriveModal() {
    if (inputDriveFolder && driveConfig.folderId && !inputDriveFolder.value) {
      inputDriveFolder.value = driveConfig.folderId;
    }
    if (inputDriveApiKey && driveConfig.apiKey && !inputDriveApiKey.value) {
      inputDriveApiKey.value = driveConfig.apiKey;
    }
    updateShuffleButtonsUI();
    var hasConfig = Boolean(driveConfig.folderId && driveConfig.apiKey);
    renderDriveModalUI(!hasConfig);
    if (modalDrive) modalDrive.style.display = 'flex';

    if (hasConfig && driveTracks.length === 0) {
      scanGoogleDriveLibrary(driveConfig.folderId, driveConfig.apiKey);
    }
  }

  function resumeOrStart(fromRemote) {
    if (!core) return;
    var audioEl = core.getAudioElement();
    var currentSrc = audioEl ? (audioEl.getAttribute('src') || '') : '';
    if (currentDriveTrack && currentSrc.indexOf('http') === 0) {
      var p = audioEl.play();
      if (p !== undefined) {
        p.then(function() {
          core.markAudioUnlocked();
          core.setPlayingState(true, getLiveLabel());
          core.publishState();
        }).catch(function() {
          startDriveTrackStream(currentDriveTrack, fromRemote);
        });
      } else {
        core.setPlayingState(true, getLiveLabel());
        core.publishState();
      }
    } else if (currentDriveTrack) {
      startDriveTrackStream(currentDriveTrack, fromRemote);
    } else if (driveTracks.length > 0) {
      playDrivePlaylist('all', driveShuffle, fromRemote);
    }
  }

  function init(coreApi) {
    core = coreApi;

    modalDrive = document.getElementById('modal-drive');
    elDriveSetupBox = document.getElementById('drive-setup-box');
    elDriveLibraryBox = document.getElementById('drive-library-box');
    inputDriveFolder = document.getElementById('input-drive-folder');
    inputDriveApiKey = document.getElementById('input-drive-apikey');
    btnDriveSave = document.getElementById('btn-drive-save');
    btnDriveToggleSetup = document.getElementById('btn-drive-toggle-setup');
    elDriveSetupMsg = document.getElementById('drive-setup-msg');
    elDrivePlaylistsBar = document.getElementById('drive-playlists-bar');
    elDriveTracksList = document.getElementById('drive-tracks-list');
    elDriveCountLabel = document.getElementById('drive-count-label');
    btnDrivePlayAll = document.getElementById('btn-drive-play-all');
    btnDriveShuffle = document.getElementById('btn-drive-shuffle');
    btnDriveRescan = document.getElementById('btn-drive-rescan');

    loadSavedDriveState();
    updateShuffleButtonsUI();

    var btnDriveMusic = document.getElementById('btn-drive-music');
    if (btnDriveMusic) btnDriveMusic.addEventListener('click', openDriveModal);

    var btnRemoteDrive = document.getElementById('btn-remote-drive');
    if (btnRemoteDrive) btnRemoteDrive.addEventListener('click', openDriveModal);

    if (btnDriveToggleSetup) {
      btnDriveToggleSetup.addEventListener('click', function() {
        var isHidden = elDriveSetupBox.style.display === 'none';
        elDriveSetupBox.style.display = isHidden ? 'block' : 'none';
      });
    }

    if (btnDriveSave) {
      btnDriveSave.addEventListener('click', function() {
        var folderId = extractDriveFolderId(inputDriveFolder.value);
        var apiKey = String(inputDriveApiKey.value || '').trim();

        if (!folderId) {
          elDriveSetupMsg.textContent = 'Pega un enlace o ID de carpeta de Google Drive válido.';
          elDriveSetupMsg.style.color = '#ff453a';
          return;
        }
        if (!apiKey || apiKey.length < 15) {
          elDriveSetupMsg.textContent = 'Pega tu Google Drive API Key válida (empieza con AIza...).';
          elDriveSetupMsg.style.color = '#ff453a';
          return;
        }

        scanGoogleDriveLibrary(folderId, apiKey, function(err) {
          if (!err && core.isRemoteMode()) {
            core.sendSyncPayload({
              type: 'cmd',
              action: 'set_drive_config',
              folderId: folderId,
              apiKey: apiKey
            });
          } else if (!err && !core.isRemoteMode()) {
            core.publishState();
          }
        });
      });
    }

    if (btnDriveRescan) {
      btnDriveRescan.addEventListener('click', function() {
        if (driveConfig.folderId && driveConfig.apiKey) {
          elDriveSetupBox.style.display = 'block';
          scanGoogleDriveLibrary(driveConfig.folderId, driveConfig.apiKey, function(err) {
            if (!err) {
              setTimeout(function() { elDriveSetupBox.style.display = 'none'; }, 1200);
            }
          });
          if (core.isRemoteMode()) {
            core.sendSyncPayload({ type: 'cmd', action: 'rescan_drive' });
          }
        }
      });
    }

    if (btnDrivePlayAll) {
      btnDrivePlayAll.addEventListener('click', function() {
        if (getTracksForPlaylist(activeDrivePlaylistId).length === 0) return;
        modalDrive.style.display = 'none';
        if (core.isRemoteMode()) {
          core.setRemoteStatusPreview(null, 'Iniciando playlist en el iPad...');
          core.sendSyncPayload({
            type: 'cmd',
            action: 'play_drive_playlist',
            playlistId: activeDrivePlaylistId,
            shuffle: driveShuffle
          });
        } else {
          playDrivePlaylist(activeDrivePlaylistId, driveShuffle, false);
        }
      });
    }

    if (btnDriveShuffle) {
      btnDriveShuffle.addEventListener('click', function() {
        if (core.isRemoteMode()) {
          driveShuffle = !driveShuffle;
          updateShuffleButtonsUI();
          core.sendSyncPayload({ type: 'cmd', action: 'drive_toggle_shuffle' });
        } else {
          toggleDriveShuffleState();
        }
      });
    }
  }

  SmartWall.Drive = {
    init: init,
    openModal: openDriveModal,
    getLiveLabel: getLiveLabel,
    getSubtitle: getDriveSubtitle,
    isShuffle: function() { return driveShuffle; },
    setShuffleFromRemoteState: function(val) {
      driveShuffle = Boolean(val);
      updateShuffleButtonsUI();
    },
    hasConfig: function() { return Boolean(driveConfig.folderId && driveConfig.apiKey); },
    getConfig: function() { return { folderId: driveConfig.folderId, apiKey: driveConfig.apiKey }; },
    applyRemoteConfig: function(folderId, apiKey) {
      if (driveConfig.folderId !== folderId || driveConfig.apiKey !== apiKey || driveTracks.length === 0) {
        if (inputDriveFolder) inputDriveFolder.value = folderId;
        if (inputDriveApiKey) inputDriveApiKey.value = apiKey;
        scanGoogleDriveLibrary(folderId, apiKey);
      }
    },
    scanLibrary: scanGoogleDriveLibrary,
    getCurrentTrack: function() { return currentDriveTrack; },
    syncCurrentTrackById: function(tid) {
      if (tid && driveTracksMap[tid]) currentDriveTrack = driveTracksMap[tid];
    },
    getActivePlaylistId: function() { return activeDrivePlaylistId; },
    playTrackById: playDriveTrackById,
    playPlaylist: playDrivePlaylist,
    playNext: playNextDriveTrack,
    playPrev: playPrevDriveTrack,
    toggleShuffle: toggleDriveShuffleState,
    resumeOrStart: resumeOrStart,
    handleAudioError: handleAudioError
  };
})(window);
