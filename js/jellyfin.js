// SMART WALL · JELLYFIN HUB (MÚSICA + PELÍCULAS/SERIES · OPTIMIZADO IPAD MINI 2)
// Sin dominio hardcodeado, toggle shuffle sin reiniciar canción y paginación ligera de RAM

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  var PAGE_LIMIT_GRID = 24;
  var PAGE_LIMIT_SONGS = 50;

  var core = null;

  var jfAuth = null;
  var hasRequestedJfAuth = false;
  var jfAudioQueue = [];
  var jfQueueBaseOrder = [];
  var jfQueueIndex = 0;
  var currentJfTrack = null;
  var jfShuffle = false;
  var jfTriedFallback = false;
  var jfConsecutiveErrors = 0;
  var jfCurrentContext = { type: 'songs', id: '', name: 'Jellyfin' };

  var jfDeviceId = '';
  var activeJfTab = 'movies';
  var activeJfMusicSub = 'albums';
  var jfNavStack = [];
  var jfLoadedItems = [];
  var jfTotalCount = 0;
  var jfSearchTimer = null;
  var jfActiveQuery = '';
  var jfCurrentViewTracks = [];
  var jfCurrentVideoState = null;
  var pendingVideoSeekSec = 0;
  var jfWantAutoPlay = false;

  var modalJellyfin = null;
  var jfHeaderSub = null;
  var jfOpenWebLink = null;
  var btnJfSettings = null;
  var jfAuthPanel = null;
  var inputJfUrl = null;
  var inputJfUser = null;
  var inputJfPass = null;
  var btnJfLogin = null;
  var btnJfRefresh = null;
  var btnJfLogout = null;
  var jfAuthStatus = null;
  var jfBrowserPanel = null;
  var jfTabs = null;
  var jfMusicSubtabs = null;
  var btnJfBack = null;
  var jfBreadcrumb = null;
  var inputJfSearch = null;
  var btnJfPlayAll = null;
  var btnJfShuffleAll = null;
  var jfContent = null;
  var btnJfLoadMore = null;

  var modalJfVideo = null;
  var btnJfVideoClose = null;
  var btnJfVideoTheater = null;
  var jfVideoFloatingBar = null;
  var btnJfVideoExitTheater = null;
  var btnJfVideoFloatClose = null;
  var jfVideoTitle = null;
  var jfVideoQuality = null;
  var jfVideoSubs = null;
  var jfVideoOpenWeb = null;
  var jfVideoResumeBar = null;
  var jfVideoResumeText = null;
  var btnJfVideoResume = null;
  var btnJfVideoDismissResume = null;
  var jfVideoStatus = null;
  var jfVideoEl = null;

  function normalizeJfUrl(raw) {
    var s = String(raw || '').trim().replace(/\/+$/, '');
    if (!s) return '';
    if (s.indexOf('http://') !== 0 && s.indexOf('https://') !== 0) {
      s = 'https://' + s;
    }
    return s;
  }

  function loadSavedJfState() {
    try {
      jfShuffle = localStorage.getItem('smartwall_jf_shuffle') === 'true';
      jfDeviceId = localStorage.getItem('smartwall_jellyfin_device_id') || '';
      if (!jfDeviceId) {
        jfDeviceId = 'smartwall-' + SmartWall.Crypto.generateRoomCode(8) + '-' + Date.now().toString(36);
        localStorage.setItem('smartwall_jellyfin_device_id', jfDeviceId);
      }
      var saved = JSON.parse(localStorage.getItem('smartwall_jellyfin_auth') || 'null');
      if (saved && saved.serverUrl) {
        jfAuth = saved;
      }
    } catch (e) {}
  }

  function updateJellyfinTileStatusUI() {
    var elTile = document.getElementById('btn-jellyfin-tile');
    var elStatus = document.getElementById('jellyfin-tile-status');
    var elRemoteStatus = document.getElementById('remote-jf-tile-status');
    var hasAuth = Boolean(jfAuth && jfAuth.token && jfAuth.serverUrl);
    var playingJf = Boolean(core && core.getAudioMode() === 'jellyfin' && core.isPlaying());

    if (elTile) {
      elTile.classList.toggle('is-playing', playingJf);
    }
    var label = 'Conectar';
    if (playingJf && currentJfTrack) {
      label = '♪ ' + currentJfTrack.name;
    } else if (hasAuth) {
      label = 'Música y Cine';
    }
    if (elStatus) elStatus.textContent = label;
    if (elRemoteStatus) elRemoteStatus.textContent = hasAuth ? 'Abrir' : 'Conectar';
  }

  function saveJfAuth(authObj) {
    jfAuth = authObj;
    try {
      if (authObj) {
        localStorage.setItem('smartwall_jellyfin_auth', JSON.stringify(authObj));
      } else {
        localStorage.removeItem('smartwall_jellyfin_auth');
      }
    } catch (e) {}
    updateJellyfinTileStatusUI();
    updateJfAuthUI();
  }

  function getJfHeaders(token) {
    var authHeader = 'MediaBrowser Client="SmartWall", Device="iPad Mini 2", DeviceId="' +
      jfDeviceId + '", Version="1.1.0"';
    if (token) {
      authHeader += ', Token="' + token + '"';
    }
    return {
      'Authorization': authHeader,
      'Content-Type': 'application/json'
    };
  }

  function formatTicksDuration(ticks) {
    if (!ticks || ticks <= 0) return '';
    var pad2 = SmartWall.Utils.pad2;
    var totalSec = Math.floor(ticks / 10000000);
    var hrs = Math.floor(totalSec / 3600);
    var mins = Math.floor((totalSec % 3600) / 60);
    var secs = totalSec % 60;
    if (hrs > 0) {
      return hrs + ':' + pad2(mins) + ':' + pad2(secs);
    }
    return mins + ':' + pad2(secs);
  }

  function formatRuntimeMinutes(ticks) {
    if (!ticks || ticks <= 0) return '';
    var totalMin = Math.round(ticks / 600000000);
    if (totalMin <= 0) return '';
    var h = Math.floor(totalMin / 60);
    var m = totalMin % 60;
    if (h > 0) return h + 'h ' + m + 'm';
    return m + ' min';
  }

  function getJfImageUrl(item, maxW) {
    if (!jfAuth || !jfAuth.serverUrl || !item) return '';
    var w = maxW || 260;
    if (item.ImageTags && item.ImageTags.Primary) {
      return jfAuth.serverUrl + '/Items/' + encodeURIComponent(item.Id) +
        '/Images/Primary?maxWidth=' + w + '&quality=78&tag=' + encodeURIComponent(item.ImageTags.Primary);
    }
    if (item.SeriesId && item.SeriesPrimaryImageTag) {
      return jfAuth.serverUrl + '/Items/' + encodeURIComponent(item.SeriesId) +
        '/Images/Primary?maxWidth=' + w + '&quality=78&tag=' + encodeURIComponent(item.SeriesPrimaryImageTag);
    }
    if (item.AlbumId && item.AlbumPrimaryImageTag) {
      return jfAuth.serverUrl + '/Items/' + encodeURIComponent(item.AlbumId) +
        '/Images/Primary?maxWidth=' + w + '&quality=78&tag=' + encodeURIComponent(item.AlbumPrimaryImageTag);
    }
    return '';
  }

  function updateJfShuffleUI() {
    if (btnJfShuffleAll) {
      btnJfShuffleAll.textContent = jfShuffle ? '🔀 Aleatorio: ON' : '🔀 Aleatorio: OFF';
      btnJfShuffleAll.classList.toggle('active', jfShuffle);
    }
    if (core && typeof core.updateRemoteTransportButtons === 'function') {
      core.updateRemoteTransportButtons();
    }
  }

  function updateJfAuthUI() {
    var hasAuth = Boolean(jfAuth && jfAuth.token && jfAuth.serverUrl);
    var savedUrl = (jfAuth && jfAuth.serverUrl) ? jfAuth.serverUrl : '';

    if (inputJfUrl && savedUrl && !inputJfUrl.value) {
      inputJfUrl.value = savedUrl;
    }
    if (inputJfUser && jfAuth && jfAuth.username && !inputJfUser.value) {
      inputJfUser.value = jfAuth.username;
    }
    if (jfOpenWebLink) {
      if (savedUrl) {
        jfOpenWebLink.href = savedUrl;
        jfOpenWebLink.style.display = 'inline-block';
      } else {
        jfOpenWebLink.removeAttribute('href');
        jfOpenWebLink.style.display = 'none';
      }
    }
    if (jfHeaderSub) {
      if (hasAuth) {
        jfHeaderSub.textContent = (jfAuth.serverName || 'Jellyfin') + ' · ' + (jfAuth.username || '');
      } else if (savedUrl) {
        jfHeaderSub.textContent = savedUrl.replace(/^https?:\/\//, '');
      } else {
        jfHeaderSub.textContent = 'Conecta tu servidor multimedia';
      }
    }
    if (btnJfRefresh) btnJfRefresh.style.display = hasAuth ? 'inline-flex' : 'none';
    if (btnJfLogout) btnJfLogout.style.display = hasAuth ? 'inline-flex' : 'none';
    if (jfBrowserPanel) jfBrowserPanel.style.display = hasAuth ? 'flex' : 'none';
    if (jfAuthPanel && hasAuth && jfLoadedItems.length === 0) {
      jfAuthPanel.style.display = 'none';
    } else if (jfAuthPanel && !hasAuth) {
      jfAuthPanel.style.display = 'block';
    }
  }

  function jfApiFetch(path, options) {
    if (!jfAuth || !jfAuth.serverUrl || !jfAuth.token) {
      return Promise.reject(new Error('No conectado a Jellyfin'));
    }
    var opts = options || {};
    var fetchOpts = {
      method: opts.method || 'GET',
      headers: getJfHeaders(jfAuth.token)
    };
    if (opts.body !== undefined) {
      fetchOpts.body = typeof opts.body === 'string' ? opts.body : JSON.stringify(opts.body);
    }

    return fetch(jfAuth.serverUrl + path, fetchOpts).then(function(res) {
      if (res.status === 401) {
        var prevUrl = jfAuth.serverUrl;
        var prevUser = jfAuth.username || '';
        saveJfAuth({ serverUrl: prevUrl, token: '', userId: '', username: prevUser, serverName: '' });
        if (jfAuthPanel) jfAuthPanel.style.display = 'block';
        if (jfAuthStatus) {
          jfAuthStatus.textContent = 'Sesión expirada. Vuelve a ingresar tu contraseña.';
          jfAuthStatus.style.color = '#ffd60a';
        }
        throw new Error('Sesión expirada (401)');
      }
      if (!res.ok) {
        throw new Error('HTTP ' + res.status);
      }
      if (res.status === 204) return null;
      return res.json().catch(function() { return null; });
    });
  }

  function loginJellyfin(serverUrlRaw, usernameRaw, passwordRaw) {
    var serverUrl = normalizeJfUrl(serverUrlRaw);
    var username = String(usernameRaw || '').trim();
    var password = String(passwordRaw || '');

    if (!serverUrl) {
      if (jfAuthStatus) {
        jfAuthStatus.textContent = 'Ingresa la URL de tu servidor Jellyfin (ej: http://192.168.1.50:8096).';
        jfAuthStatus.style.color = '#ff453a';
      }
      return;
    }

    if (!username) {
      if (jfAuthStatus) {
        jfAuthStatus.textContent = 'Ingresa tu usuario de Jellyfin.';
        jfAuthStatus.style.color = '#ff453a';
      }
      return;
    }

    if (jfAuthStatus) {
      jfAuthStatus.textContent = 'Conectando con ' + serverUrl.replace(/^https?:\/\//, '') + '...';
      jfAuthStatus.style.color = '#64d2ff';
    }
    if (btnJfLogin) btnJfLogin.disabled = true;

    fetch(serverUrl + '/Users/AuthenticateByName', {
      method: 'POST',
      headers: getJfHeaders(null),
      body: JSON.stringify({ Username: username, Pw: password })
    })
      .then(function(res) {
        if (!res.ok) {
          if (res.status === 401 || res.status === 400) {
            throw new Error('Usuario o contraseña incorrectos.');
          }
          throw new Error('Error del servidor (HTTP ' + res.status + ')');
        }
        return res.json();
      })
      .then(function(data) {
        if (!data || !data.AccessToken || !data.User) {
          throw new Error('Respuesta inválida del servidor.');
        }
        var authObj = {
          serverUrl: serverUrl,
          token: data.AccessToken,
          userId: data.User.Id,
          username: data.User.Name || username,
          serverName: 'Jellyfin'
        };
        if (inputJfPass) inputJfPass.value = '';
        saveJfAuth(authObj);
        if (jfAuthStatus) {
          jfAuthStatus.textContent = '✓ Conectado como ' + authObj.username;
          jfAuthStatus.style.color = '#30d158';
        }
        if (jfAuthPanel) jfAuthPanel.style.display = 'none';

        if (core && core.isRemoteMode()) {
          core.sendSyncPayload({
            type: 'cmd',
            action: 'set_jf_auth',
            auth: authObj
          });
        } else if (core) {
          core.publishState();
        }

        jfApiFetch('/System/Info/Public').then(function(info) {
          if (info && info.ServerName && jfAuth) {
            jfAuth.serverName = info.ServerName;
            saveJfAuth(jfAuth);
          }
        }).catch(function() {});

        jfNavStack = [];
        loadJfCurrentView(0, false);
      })
      .catch(function(err) {
        console.error('Jellyfin auth error:', err);
        if (jfAuthStatus) {
          jfAuthStatus.textContent = 'Error: ' + (err.message || 'No se pudo conectar');
          jfAuthStatus.style.color = '#ff453a';
        }
      })
      .then(function() {
        if (btnJfLogin) btnJfLogin.disabled = false;
      });
  }

  function buildJfAudioPrimaryUrl(trackId) {
    if (!jfAuth || !jfAuth.serverUrl || !jfAuth.token) return '';
    return jfAuth.serverUrl + '/Audio/' + encodeURIComponent(trackId) +
      '/universal?UserId=' + encodeURIComponent(jfAuth.userId) +
      '&DeviceId=' + encodeURIComponent(jfDeviceId) +
      '&MaxStreamingBitrate=320000&Container=mp3,aac,m4a&TranscodingContainer=aac&TranscodingProtocol=http&AudioCodec=aac' +
      '&api_key=' + encodeURIComponent(jfAuth.token);
  }

  function buildJfAudioFallbackUrl(trackId) {
    if (!jfAuth || !jfAuth.serverUrl || !jfAuth.token) return '';
    return jfAuth.serverUrl + '/Audio/' + encodeURIComponent(trackId) +
      '/stream.mp3?static=false&AudioCodec=mp3&AudioBitRate=192000&api_key=' + encodeURIComponent(jfAuth.token);
  }

  function normalizeJfTrackItem(item, fallbackAlbum) {
    var artists = (Array.isArray(item.Artists) && item.Artists.length > 0)
      ? item.Artists.join(', ')
      : (item.AlbumArtist || '');
    return {
      id: item.Id,
      name: item.Name || 'Sin título',
      artist: artists || 'Jellyfin',
      album: item.Album || fallbackAlbum || '',
      albumId: item.AlbumId || (item.ImageTags && item.ImageTags.Primary ? item.Id : ''),
      runTimeTicks: item.RunTimeTicks || 0
    };
  }

  function getJfTrackSubtitle() {
    if (!currentJfTrack) return 'Jellyfin';
    var artist = currentJfTrack.artist || 'Jellyfin';
    var pos = jfAudioQueue.length > 0 ? (' · ' + (jfQueueIndex + 1) + ' de ' + jfAudioQueue.length) : '';
    return artist + pos;
  }

  function getLiveLabel() {
    return jfShuffle ? '● JELLYFIN · ALEATORIO' : '● JELLYFIN · MÚSICA';
  }

  function startJfTrackStream(track, fromRemote) {
    if (!track || !jfAuth || !jfAuth.token || !core) return;

    currentJfTrack = track;
    jfTriedFallback = false;
    core.setAudioModeUI('jellyfin');

    var artId = track.albumId || track.id;
    var artUrl = artId
      ? (jfAuth.serverUrl + '/Items/' + encodeURIComponent(artId) + '/Images/Primary?maxWidth=180&quality=78')
      : '';

    core.setNowPlayingMeta({
      title: track.name,
      artist: getJfTrackSubtitle(),
      coverUrl: artUrl,
      monogram: 'JF',
      background: 'linear-gradient(135deg, #aa5cc3 0%, #00a4dc 120%)'
    });
    highlightActiveJfTrackInUI();

    core.playAudioUrl(buildJfAudioPrimaryUrl(track.id), {
      fromRemote: fromRemote,
      connectingLabel: 'Cargando audio Jellyfin...',
      liveLabel: getLiveLabel(),
      errorLabel: 'Error · Toca Play',
      onPlaying: function() {
        jfConsecutiveErrors = 0;
      }
    });
  }

  function arrangeJfQueue(baseList, startTrackId, useShuffle) {
    if (useShuffle) {
      if (startTrackId) {
        var first = baseList.filter(function(t) { return t.id === startTrackId; });
        var rest = SmartWall.Utils.shuffleArray(baseList.filter(function(t) { return t.id !== startTrackId; }));
        jfAudioQueue = first.concat(rest);
        jfQueueIndex = 0;
      } else {
        jfAudioQueue = SmartWall.Utils.shuffleArray(baseList);
        jfQueueIndex = 0;
      }
    } else {
      jfAudioQueue = baseList.slice();
      var idx = 0;
      if (startTrackId) {
        for (var i = 0; i < jfAudioQueue.length; i++) {
          if (jfAudioQueue[i].id === startTrackId) {
            idx = i;
            break;
          }
        }
      }
      jfQueueIndex = idx;
    }
  }

  function buildJfQueueAndPlay(tracksList, startTrackId, forceShuffle, fromRemote, contextMeta) {
    if (!Array.isArray(tracksList) || tracksList.length === 0) return;
    if (typeof forceShuffle === 'boolean') {
      jfShuffle = forceShuffle;
      localStorage.setItem('smartwall_jf_shuffle', jfShuffle ? 'true' : 'false');
      updateJfShuffleUI();
    }
    if (contextMeta) {
      jfCurrentContext = contextMeta;
    }
    jfQueueBaseOrder = tracksList.slice();
    arrangeJfQueue(jfQueueBaseOrder, startTrackId, jfShuffle);

    if (jfAudioQueue.length > 0) {
      startJfTrackStream(jfAudioQueue[jfQueueIndex], fromRemote);
    }
  }

  function playNextJfTrack(fromRemote) {
    if (jfAudioQueue.length === 0) return;
    jfQueueIndex = (jfQueueIndex + 1) % jfAudioQueue.length;
    startJfTrackStream(jfAudioQueue[jfQueueIndex], fromRemote);
  }

  function playPrevJfTrack(fromRemote) {
    if (jfAudioQueue.length === 0) return;
    var audioEl = core ? core.getAudioElement() : null;
    if (audioEl && audioEl.currentTime && audioEl.currentTime > 4) {
      audioEl.currentTime = 0;
      return;
    }
    jfQueueIndex = (jfQueueIndex - 1 + jfAudioQueue.length) % jfAudioQueue.length;
    startJfTrackStream(jfAudioQueue[jfQueueIndex], fromRemote);
  }

  // Reordena la cola sin reiniciar la pista actual desde 0:00
  function toggleJfShuffleState() {
    jfShuffle = !jfShuffle;
    localStorage.setItem('smartwall_jf_shuffle', jfShuffle ? 'true' : 'false');
    updateJfShuffleUI();

    if (currentJfTrack && (jfQueueBaseOrder.length > 0 || jfAudioQueue.length > 0)) {
      var source = jfQueueBaseOrder.length > 0 ? jfQueueBaseOrder : jfAudioQueue;
      arrangeJfQueue(source, currentJfTrack.id, jfShuffle);
      if (core && core.getAudioMode() === 'jellyfin') {
        core.updateTrackSubtitle(getJfTrackSubtitle());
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
    if (currentJfTrack && !jfTriedFallback) {
      jfTriedFallback = true;
      audioEl.src = buildJfAudioFallbackUrl(currentJfTrack.id);
      audioEl.load();
      var pJf = audioEl.play();
      if (pJf && typeof pJf.catch === 'function') {
        pJf.catch(function() {
          core.setPlayingState(false, 'No disponible · Reintentando...');
          core.publishState();
        });
      }
      return true;
    }
    if (jfAudioQueue.length > 1 && jfConsecutiveErrors < 3) {
      jfConsecutiveErrors++;
      core.setPlayingState(false, 'Saltando pista no disponible...');
      core.publishState();
      setTimeout(function() {
        if (core.getAudioMode() === 'jellyfin') playNextJfTrack(true);
      }, 1400);
      return true;
    }
    return false;
  }

  function highlightActiveJfTrackInUI() {
    if (!jfContent) return;
    var rows = jfContent.querySelectorAll('.jf-track-row');
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var tid = row.getAttribute('data-jf-track');
      var numEl = row.querySelector('.drive-track-num');
      if (currentJfTrack && tid === currentJfTrack.id) {
        row.classList.add('active');
        if (numEl) numEl.textContent = '▶';
      } else {
        row.classList.remove('active');
        if (numEl) numEl.textContent = row.getAttribute('data-jf-num') || '';
      }
    }
  }

  function buildJfViewPath(startIndex) {
    var uid = encodeURIComponent(jfAuth.userId);
    var start = startIndex || 0;
    var fields = 'PrimaryImageAspectRatio,BasicSyncInfo,RunTimeTicks,ProductionYear,Album,AlbumId,AlbumArtist,Artists,UserData,Container';

    if (jfActiveQuery) {
      return '/Users/' + uid + '/Items?SearchTerm=' + encodeURIComponent(jfActiveQuery) +
        '&IncludeItemTypes=Movie,Series,Episode,MusicAlbum,Audio,Playlist&Recursive=true&Limit=' + PAGE_LIMIT_GRID + '&StartIndex=' + start +
        '&Fields=' + fields + '&ImageTypeLimit=1';
    }

    if (jfNavStack.length > 0) {
      var top = jfNavStack[jfNavStack.length - 1];
      if (top.kind === 'seasons') {
        return '/Shows/' + encodeURIComponent(top.id) + '/Seasons?UserId=' + uid + '&Fields=' + fields;
      }
      if (top.kind === 'episodes') {
        return '/Shows/' + encodeURIComponent(top.seriesId) + '/Episodes?SeasonId=' + encodeURIComponent(top.id) +
          '&UserId=' + uid + '&Fields=Overview,RunTimeTicks,UserData,PrimaryImageAspectRatio&ImageTypeLimit=1';
      }
      if (top.kind === 'album') {
        return '/Users/' + uid + '/Items?ParentId=' + encodeURIComponent(top.id) +
          '&IncludeItemTypes=Audio&Recursive=true&SortBy=ParentIndexNumber,IndexNumber,SortName&Limit=200&Fields=' + fields;
      }
      if (top.kind === 'artist') {
        return '/Users/' + uid + '/Items?AlbumArtistIds=' + encodeURIComponent(top.id) +
          '&IncludeItemTypes=MusicAlbum&Recursive=true&SortBy=ProductionYear,SortName&Limit=60&Fields=' + fields + '&ImageTypeLimit=1';
      }
      if (top.kind === 'playlist') {
        return '/Playlists/' + encodeURIComponent(top.id) + '/Items?UserId=' + uid +
          '&Limit=200&Fields=' + fields + '&ImageTypeLimit=1';
      }
    }

    if (activeJfTab === 'movies') {
      return '/Users/' + uid + '/Items?IncludeItemTypes=Movie&Recursive=true&SortBy=DateCreated,SortName&SortOrder=Descending&Limit=' + PAGE_LIMIT_GRID + '&StartIndex=' + start +
        '&Fields=' + fields + '&ImageTypeLimit=1';
    }
    if (activeJfTab === 'series') {
      return '/Users/' + uid + '/Items?IncludeItemTypes=Series&Recursive=true&SortBy=SortName&SortOrder=Ascending&Limit=' + PAGE_LIMIT_GRID + '&StartIndex=' + start +
        '&Fields=' + fields + '&ImageTypeLimit=1';
    }
    if (activeJfTab === 'playlists') {
      return '/Users/' + uid + '/Items?IncludeItemTypes=Playlist&Recursive=true&SortBy=SortName&SortOrder=Ascending&Limit=' + PAGE_LIMIT_GRID + '&StartIndex=' + start +
        '&Fields=' + fields + '&ImageTypeLimit=1';
    }
    if (activeJfTab === 'resume') {
      return '/Users/' + uid + '/Items/Resume?Limit=' + PAGE_LIMIT_GRID + '&MediaTypes=Video&Fields=' + fields + '&ImageTypeLimit=1';
    }

    if (activeJfMusicSub === 'songs') {
      return '/Users/' + uid + '/Items?IncludeItemTypes=Audio&Recursive=true&SortBy=SortName&SortOrder=Ascending&Limit=' + PAGE_LIMIT_SONGS + '&StartIndex=' + start +
        '&Fields=' + fields;
    }
    if (activeJfMusicSub === 'artists') {
      return '/Artists/AlbumArtists?UserId=' + uid + '&SortBy=SortName&SortOrder=Ascending&Limit=' + PAGE_LIMIT_GRID + '&StartIndex=' + start +
        '&Fields=' + fields + '&ImageTypeLimit=1';
    }
    return '/Users/' + uid + '/Items?IncludeItemTypes=MusicAlbum&Recursive=true&SortBy=DateCreated,SortName&SortOrder=Descending&Limit=' + PAGE_LIMIT_GRID + '&StartIndex=' + start +
      '&Fields=' + fields + '&ImageTypeLimit=1';
  }

  function updateJfToolbarState(hasTracksInView) {
    if (jfMusicSubtabs) {
      var showSub = !jfActiveQuery && jfNavStack.length === 0 && activeJfTab === 'music';
      jfMusicSubtabs.style.display = showSub ? 'flex' : 'none';
    }
    if (btnJfBack) {
      btnJfBack.style.display = (!jfActiveQuery && jfNavStack.length > 0) ? 'inline-block' : 'none';
    }
    if (jfBreadcrumb) {
      if (jfActiveQuery) {
        jfBreadcrumb.textContent = 'Buscar: "' + jfActiveQuery + '"';
      } else if (jfNavStack.length > 0) {
        jfBreadcrumb.textContent = jfNavStack[jfNavStack.length - 1].title || 'Jellyfin';
      } else {
        var namesMap = {
          movies: 'Películas',
          series: 'Series',
          music: activeJfMusicSub === 'songs' ? 'Canciones' : (activeJfMusicSub === 'artists' ? 'Artistas' : 'Álbumes'),
          playlists: 'Playlists',
          resume: 'Continuar viendo'
        };
        jfBreadcrumb.textContent = namesMap[activeJfTab] || 'Jellyfin';
      }
    }
    if (btnJfPlayAll) btnJfPlayAll.style.display = hasTracksInView ? 'inline-flex' : 'none';
    if (btnJfShuffleAll) btnJfShuffleAll.style.display = hasTracksInView ? 'inline-flex' : 'none';
    updateJfShuffleUI();
  }

  function loadJfCurrentView(startIndex, append) {
    if (!jfAuth || !jfAuth.token) {
      updateJfAuthUI();
      return;
    }
    var start = startIndex || 0;
    if (!append) {
      jfLoadedItems = [];
      jfCurrentViewTracks = [];
      if (jfContent) jfContent.innerHTML = '<div class="jf-empty-state">Cargando biblioteca desde Jellyfin...</div>';
      if (btnJfLoadMore) btnJfLoadMore.style.display = 'none';
    }

    updateJfToolbarState(false);

    jfApiFetch(buildJfViewPath(start))
      .then(function(data) {
        var items = (data && Array.isArray(data.Items)) ? data.Items : [];
        jfTotalCount = (data && typeof data.TotalRecordCount === 'number') ? data.TotalRecordCount : items.length;

        if (!append && jfNavStack.length > 0) {
          var top = jfNavStack[jfNavStack.length - 1];
          if (top.kind === 'seasons' && items.length === 1) {
            jfNavStack[jfNavStack.length - 1] = {
              kind: 'episodes',
              id: items[0].Id,
              seriesId: top.id,
              title: top.title + ' · ' + (items[0].Name || 'Temporada 1')
            };
            loadJfCurrentView(0, false);
            return;
          }
        }

        jfLoadedItems = append ? jfLoadedItems.concat(items) : items;
        renderJfItems(jfLoadedItems);

        if (btnJfLoadMore) {
          var showMore = jfTotalCount > jfLoadedItems.length && items.length > 0;
          btnJfLoadMore.style.display = showMore ? 'inline-flex' : 'none';
        }
      })
      .catch(function(err) {
        console.error('Jellyfin browse error:', err);
        if (jfContent && !append) {
          jfContent.innerHTML = '<div class="jf-empty-state">Error al cargar desde Jellyfin: ' + SmartWall.Utils.escapeHtml(err.message || '') + '</div>';
        }
      });
  }

  function renderJfItems(items) {
    if (!jfContent) return;
    var esc = SmartWall.Utils.escapeHtml;

    if (!items || items.length === 0) {
      updateJfToolbarState(false);
      jfContent.innerHTML = '<div class="jf-empty-state">No hay elementos en esta sección.</div>';
      return;
    }

    var audioItems = items.filter(function(it) { return it.Type === 'Audio'; });
    var hasAudioTracks = audioItems.length > 0;
    var isAllEpisodes = items.every(function(it) { return it.Type === 'Episode'; });
    var isAllAudio = items.every(function(it) { return it.Type === 'Audio'; });

    if (hasAudioTracks) {
      var ctxTitle = jfNavStack.length > 0 ? jfNavStack[jfNavStack.length - 1].title : 'Jellyfin';
      jfCurrentViewTracks = audioItems.map(function(a) { return normalizeJfTrackItem(a, ctxTitle); });
    } else {
      jfCurrentViewTracks = [];
    }

    updateJfToolbarState(jfCurrentViewTracks.length > 0);

    var html = '';

    if (isAllEpisodes) {
      html += '<div class="jf-episode-list">';
      for (var i = 0; i < items.length; i++) {
        var ep = items[i];
        var imgUrl = getJfImageUrl(ep, 240);
        var epCode = 'T' + (ep.ParentIndexNumber || 1) + 'E' + (ep.IndexNumber || (i + 1));
        var dur = formatRuntimeMinutes(ep.RunTimeTicks);
        var pct = (ep.UserData && typeof ep.UserData.PlayedPercentage === 'number')
          ? Math.min(100, Math.round(ep.UserData.PlayedPercentage))
          : 0;
        html += '<button class="jf-episode-row" data-jf-idx="' + i + '" type="button">' +
          '<div class="jf-episode-thumb">' +
            (imgUrl ? '<img src="' + esc(imgUrl) + '" alt="">' : '<span>🎬</span>') +
            (pct > 2 ? '<div class="jf-progress-bar"><div class="jf-progress-fill" style="width:' + pct + '%;"></div></div>' : '') +
          '</div>' +
          '<div class="jf-card-meta" style="padding:0;flex:1;">' +
            '<div class="jf-card-title">' + esc(epCode + ' · ' + (ep.Name || 'Episodio')) + '</div>' +
            '<div class="jf-card-sub">' + esc(dur || ep.SeriesName || 'Episodio') + '</div>' +
          '</div>' +
        '</button>';
      }
      html += '</div>';
    } else if (isAllAudio) {
      html += '<div class="jf-list-grid">';
      for (var t = 0; t < items.length; t++) {
        var trItem = items[t];
        var norm = jfCurrentViewTracks[t];
        var isAct = currentJfTrack && currentJfTrack.id === trItem.Id;
        var durStr = formatTicksDuration(trItem.RunTimeTicks);
        var trackNum = trItem.IndexNumber ? String(trItem.IndexNumber) : String(t + 1);
        html += '<button class="jf-track-row' + (isAct ? ' active' : '') + '" data-jf-idx="' + t + '" data-jf-track="' + esc(trItem.Id) + '" data-jf-num="' + esc(trackNum) + '" type="button">' +
          '<span class="drive-track-num">' + (isAct ? '▶' : esc(trackNum)) + '</span>' +
          '<div class="drive-track-meta">' +
            '<div class="drive-track-name">' + esc(norm.name) + '</div>' +
            '<div class="drive-track-folder">' + esc(norm.artist + (norm.album ? ' · ' + norm.album : '')) + '</div>' +
          '</div>' +
          (durStr ? '<span class="jf-track-dur">' + esc(durStr) + '</span>' : '') +
        '</button>';
      }
      html += '</div>';
    } else {
      var gridVideosAndFolders = [];
      var searchAudios = [];
      for (var k = 0; k < items.length; k++) {
        if (items[k].Type === 'Audio') {
          searchAudios.push({ item: items[k], origIdx: k });
        } else {
          gridVideosAndFolders.push({ item: items[k], origIdx: k });
        }
      }

      if (gridVideosAndFolders.length > 0) {
        var usePoster = gridVideosAndFolders.some(function(x) {
          return x.item.Type === 'Movie' || x.item.Type === 'Series' || x.item.Type === 'Episode' || x.item.Type === 'Season';
        });
        html += '<div class="' + (usePoster ? 'jf-poster-grid' : 'jf-square-grid') + '">';
        for (var g = 0; g < gridVideosAndFolders.length; g++) {
          var entry = gridVideosAndFolders[g];
          var it = entry.item;
          var img = getJfImageUrl(it, 260);
          var pctG = (it.UserData && typeof it.UserData.PlayedPercentage === 'number')
            ? Math.min(100, Math.round(it.UserData.PlayedPercentage))
            : 0;
          var fallbackIcon = '🎬';
          var subText = it.ProductionYear ? String(it.ProductionYear) : '';
          var badgeText = '';

          if (it.Type === 'Series') {
            fallbackIcon = '📺';
            badgeText = 'Serie';
          } else if (it.Type === 'Season') {
            fallbackIcon = '📺';
          } else if (it.Type === 'Episode') {
            fallbackIcon = '▶';
            badgeText = 'T' + (it.ParentIndexNumber || 1) + 'E' + (it.IndexNumber || 1);
            subText = it.SeriesName || formatRuntimeMinutes(it.RunTimeTicks);
          } else if (it.Type === 'MusicAlbum') {
            fallbackIcon = '💿';
            subText = it.AlbumArtist || (it.ProductionYear ? String(it.ProductionYear) : 'Álbum');
          } else if (it.Type === 'MusicArtist') {
            fallbackIcon = '🎤';
            subText = 'Artista';
          } else if (it.Type === 'Playlist') {
            fallbackIcon = '📋';
            subText = 'Playlist';
          } else if (it.Type === 'Movie') {
            var rt = formatRuntimeMinutes(it.RunTimeTicks);
            subText = [it.ProductionYear ? String(it.ProductionYear) : '', rt].filter(Boolean).join(' · ');
          }

          html += '<button class="jf-media-card" data-jf-idx="' + entry.origIdx + '" type="button">' +
            '<div class="' + (usePoster ? 'jf-poster-wrap' : 'jf-square-wrap') + '">' +
              (img
                ? '<img class="jf-card-img" src="' + esc(img) + '" alt="">'
                : '<div class="jf-card-fallback">' + fallbackIcon + '</div>') +
              (badgeText ? '<span class="jf-card-badge">' + esc(badgeText) + '</span>' : '') +
              (pctG > 2 ? '<div class="jf-progress-bar"><div class="jf-progress-fill" style="width:' + pctG + '%;"></div></div>' : '') +
            '</div>' +
            '<div class="jf-card-meta">' +
              '<div class="jf-card-title">' + esc(it.Name || 'Sin título') + '</div>' +
              '<div class="jf-card-sub">' + esc(subText || ' ') + '</div>' +
            '</div>' +
          '</button>';
        }
        html += '</div>';
      }

      if (searchAudios.length > 0) {
        if (gridVideosAndFolders.length > 0) {
          html += '<div style="margin:14px 0 8px 0;font-size:12px;font-weight:700;color:var(--label-tertiary);text-transform:uppercase;">Canciones</div>';
        }
        html += '<div class="jf-list-grid">';
        for (var a = 0; a < searchAudios.length; a++) {
          var entryA = searchAudios[a];
          var trA = entryA.item;
          var normA = normalizeJfTrackItem(trA, '');
          var isActA = currentJfTrack && currentJfTrack.id === trA.Id;
          var durA = formatTicksDuration(trA.RunTimeTicks);
          html += '<button class="jf-track-row' + (isActA ? ' active' : '') + '" data-jf-idx="' + entryA.origIdx + '" data-jf-track="' + esc(trA.Id) + '" data-jf-num="' + (a + 1) + '" type="button">' +
            '<span class="drive-track-num">' + (isActA ? '▶' : (a + 1)) + '</span>' +
            '<div class="drive-track-meta">' +
              '<div class="drive-track-name">' + esc(normA.name) + '</div>' +
              '<div class="drive-track-folder">' + esc(normA.artist + (normA.album ? ' · ' + normA.album : '')) + '</div>' +
            '</div>' +
            (durA ? '<span class="jf-track-dur">' + esc(durA) + '</span>' : '') +
          '</button>';
        }
        html += '</div>';
      }
    }

    jfContent.innerHTML = html;

    var imgs = jfContent.querySelectorAll('.jf-card-img, .jf-episode-thumb img');
    for (var im = 0; im < imgs.length; im++) {
      (function(imgEl) {
        imgEl.addEventListener('error', function() {
          var parent = imgEl.parentNode;
          if (parent) {
            imgEl.style.display = 'none';
            var fb = document.createElement('div');
            fb.className = 'jf-card-fallback';
            fb.textContent = '🎬';
            parent.appendChild(fb);
          }
        });
      })(imgs[im]);
    }

    var cards = jfContent.querySelectorAll('[data-jf-idx]');
    for (var c = 0; c < cards.length; c++) {
      (function(el) {
        el.addEventListener('click', function() {
          var idx = parseInt(el.getAttribute('data-jf-idx'), 10);
          var item = jfLoadedItems[idx];
          if (item) handleJfItemClick(item);
        });
      })(cards[c]);
    }
  }

  function handleJfItemClick(item) {
    if (!item || !core) return;

    if (item.Type === 'Series') {
      jfActiveQuery = '';
      if (inputJfSearch) inputJfSearch.value = '';
      jfNavStack.push({ kind: 'seasons', id: item.Id, title: item.Name || 'Serie' });
      loadJfCurrentView(0, false);
      return;
    }

    if (item.Type === 'Season') {
      var parentTop = jfNavStack.length > 0 ? jfNavStack[jfNavStack.length - 1] : null;
      var seriesId = item.SeriesId || (parentTop ? parentTop.id : '');
      var baseName = item.SeriesName || (parentTop ? parentTop.title : '');
      jfNavStack.push({
        kind: 'episodes',
        id: item.Id,
        seriesId: seriesId,
        title: baseName ? (baseName + ' · ' + item.Name) : item.Name
      });
      loadJfCurrentView(0, false);
      return;
    }

    if (item.Type === 'MusicAlbum') {
      jfActiveQuery = '';
      if (inputJfSearch) inputJfSearch.value = '';
      jfNavStack.push({ kind: 'album', id: item.Id, title: item.Name || 'Álbum' });
      loadJfCurrentView(0, false);
      return;
    }

    if (item.Type === 'MusicArtist') {
      jfActiveQuery = '';
      if (inputJfSearch) inputJfSearch.value = '';
      jfNavStack.push({ kind: 'artist', id: item.Id, title: item.Name || 'Artista' });
      loadJfCurrentView(0, false);
      return;
    }

    if (item.Type === 'Playlist') {
      jfActiveQuery = '';
      if (inputJfSearch) inputJfSearch.value = '';
      jfNavStack.push({ kind: 'playlist', id: item.Id, title: item.Name || 'Playlist' });
      loadJfCurrentView(0, false);
      return;
    }

    if (item.Type === 'Audio') {
      var top = jfNavStack.length > 0 ? jfNavStack[jfNavStack.length - 1] : null;
      var ctxType = top ? top.kind : 'songs';
      var ctxId = top ? top.id : '';
      var norm = normalizeJfTrackItem(item, top ? top.title : '');

      if (core.isRemoteMode()) {
        if (modalJellyfin) modalJellyfin.style.display = 'none';
        core.setRemoteStatusPreview(norm.name, 'Reproduciendo en Jellyfin del iPad...');
        core.sendSyncPayload({
          type: 'cmd',
          action: 'jf_play_track',
          trackId: norm.id,
          contextType: ctxType,
          contextId: ctxId,
          title: norm.name,
          artist: norm.artist,
          album: norm.album,
          albumId: norm.albumId,
          runTimeTicks: norm.runTimeTicks
        });
      } else {
        var list = jfCurrentViewTracks.length > 0 ? jfCurrentViewTracks : [norm];
        buildJfQueueAndPlay(list, norm.id, jfShuffle, false, { type: ctxType, id: ctxId, name: norm.album || 'Jellyfin' });
      }
      return;
    }

    if (item.Type === 'Movie' || item.Type === 'Episode' || item.MediaType === 'Video') {
      if (core.isRemoteMode()) {
        if (modalJellyfin) modalJellyfin.style.display = 'none';
        core.setRemoteStatusPreview(null, 'Abriendo "' + (item.Name || 'video') + '" en el iPad...');
        core.sendSyncPayload({
          type: 'cmd',
          action: 'jf_play_video',
          itemId: item.Id
        });
      } else {
        openJfVideoPlayer(item);
      }
    }
  }

  function getJfQualityPreset(quality) {
    if (quality === '480p') {
      return { maxBitrate: 1800000, maxWidth: 854, maxHeight: 480, forceTranscode: true };
    }
    if (quality === '720p') {
      return { maxBitrate: 4000000, maxWidth: 1280, maxHeight: 720, forceTranscode: true };
    }
    if (quality === 'direct') {
      return { maxBitrate: 20000000, maxWidth: 1920, maxHeight: 1080, forceTranscode: false };
    }
    return { maxBitrate: 4500000, maxWidth: 1280, maxHeight: 720, forceTranscode: false };
  }

  function buildIos12DeviceProfile(maxBitrate, maxWidth, maxHeight, forceTranscode) {
    var directProfiles = forceTranscode
      ? []
      : [
          { Container: 'mp4,m4v,mov', Type: 'Video', VideoCodec: 'h264', AudioCodec: 'aac,mp3' },
          { Container: 'mp3,aac,m4a', Type: 'Audio' }
        ];

    return {
      Name: 'SmartWall iPad Mini 2 iOS 12',
      MaxStreamingBitrate: maxBitrate,
      MaxStaticBitrate: 20000000,
      MusicStreamingTranscodingBitrate: 320000,
      DirectPlayProfiles: directProfiles,
      TranscodingProfiles: [
        {
          Container: 'ts',
          Type: 'Video',
          VideoCodec: 'h264',
          AudioCodec: 'aac',
          Protocol: 'hls',
          Context: 'Streaming',
          MaxAudioChannels: '2',
          MinSegments: 2,
          BreakOnNonKeyFrames: true,
          EnableSubtitlesInManifest: false
        },
        {
          Container: 'mp4',
          Type: 'Video',
          VideoCodec: 'h264',
          AudioCodec: 'aac',
          Protocol: 'http',
          Context: 'Streaming',
          MaxAudioChannels: '2'
        }
      ],
      CodecProfiles: [
        {
          Type: 'Video',
          Codec: 'h264',
          Conditions: [
            { Condition: 'EqualsAny', Property: 'VideoProfile', Value: 'high|main|baseline|constrained baseline', IsRequired: false },
            { Condition: 'LessThanEqual', Property: 'VideoLevel', Value: '41', IsRequired: false },
            { Condition: 'LessThanEqual', Property: 'Width', Value: String(maxWidth), IsRequired: true },
            { Condition: 'LessThanEqual', Property: 'Height', Value: String(maxHeight), IsRequired: true },
            { Condition: 'LessThanEqual', Property: 'VideoBitDepth', Value: '8', IsRequired: false },
            { Condition: 'NotEquals', Property: 'IsAnamorphic', Value: 'true', IsRequired: false },
            { Condition: 'NotEquals', Property: 'IsInterlaced', Value: 'true', IsRequired: false }
          ]
        },
        {
          Type: 'VideoAudio',
          Codec: 'aac',
          Conditions: [
            { Condition: 'LessThanEqual', Property: 'AudioChannels', Value: '2', IsRequired: false }
          ]
        }
      ],
      SubtitleProfiles: [
        { Format: 'srt', Method: 'Encode' },
        { Format: 'subrip', Method: 'Encode' },
        { Format: 'ass', Method: 'Encode' },
        { Format: 'ssa', Method: 'Encode' },
        { Format: 'vtt', Method: 'Encode' },
        { Format: 'pgssub', Method: 'Encode' },
        { Format: 'dvdsub', Method: 'Encode' },
        { Format: 'dvbsub', Method: 'Encode' }
      ]
    };
  }

  function resolveJfAbsoluteUrl(relOrAbs) {
    if (!relOrAbs || !jfAuth || !jfAuth.serverUrl) return '';
    var url = String(relOrAbs);
    if (url.indexOf('http://') !== 0 && url.indexOf('https://') !== 0) {
      if (url.charAt(0) !== '/') url = '/' + url;
      url = jfAuth.serverUrl + url;
    }
    if (url.indexOf('api_key=') === -1 && url.indexOf('ApiKey=') === -1 && jfAuth.token) {
      url += (url.indexOf('?') !== -1 ? '&' : '?') + 'api_key=' + encodeURIComponent(jfAuth.token);
    }
    return url;
  }

  function getSafeDirectContainer(ms) {
    if (!ms || !ms.Container) return 'mp4';
    var raw = String(ms.Container).toLowerCase().split(',')[0].trim();
    if (raw === 'mp4' || raw === 'm4v' || raw === 'mov') return raw;
    return 'mp4';
  }

  function requestJfPlaybackInfo(itemId, quality, subtitleIdx, existingMediaSourceId) {
    var preset = getJfQualityPreset(quality);
    var needEncodeSubs = typeof subtitleIdx === 'number' && subtitleIdx >= 0;
    var forceTranscode = preset.forceTranscode || needEncodeSubs;

    var payload = {
      UserId: jfAuth.userId,
      MaxStreamingBitrate: preset.maxBitrate,
      EnableDirectPlay: !forceTranscode && quality !== '720p' && quality !== '480p',
      EnableDirectStream: !forceTranscode && quality !== '720p' && quality !== '480p',
      EnableTranscoding: quality !== 'direct' || needEncodeSubs,
      AllowVideoStreamCopy: !needEncodeSubs,
      AllowAudioStreamCopy: true,
      AutoOpenLiveStream: true,
      SubtitleStreamIndex: needEncodeSubs ? subtitleIdx : -1,
      DeviceProfile: buildIos12DeviceProfile(preset.maxBitrate, preset.maxWidth, preset.maxHeight, forceTranscode)
    };
    if (existingMediaSourceId) {
      payload.MediaSourceId = existingMediaSourceId;
    }

    return jfApiFetch('/Items/' + encodeURIComponent(itemId) + '/PlaybackInfo?UserId=' + encodeURIComponent(jfAuth.userId), {
      method: 'POST',
      body: payload
    });
  }

  function buildJfDirectStreamUrl(itemId, mediaSourceId, container) {
    if (!jfAuth || !jfAuth.serverUrl || !jfAuth.token) return '';
    var safeCont = container || 'mp4';
    var msId = mediaSourceId || itemId;
    return jfAuth.serverUrl + '/Videos/' + encodeURIComponent(itemId) +
      '/stream.' + safeCont + '?Static=true&MediaSourceId=' + encodeURIComponent(msId) +
      '&DeviceId=' + encodeURIComponent(jfDeviceId) +
      '&api_key=' + encodeURIComponent(jfAuth.token);
  }

  function tryJfAutoPlayIfWanted() {
    if (!jfWantAutoPlay || !jfVideoEl || !jfCurrentVideoState) return;
    if (jfVideoEl.paused) {
      try {
        var p = jfVideoEl.play();
        if (p && typeof p.catch === 'function') p.catch(function() {});
      } catch (e) {}
    }
  }

  function buildJfVideoCandidates(info, itemId, quality, subtitleIdx) {
    if (!jfAuth || !jfAuth.serverUrl || !jfAuth.token) return [];
    var ms = (info && Array.isArray(info.MediaSources) && info.MediaSources.length > 0) ? info.MediaSources[0] : null;
    var mediaSourceId = (ms && ms.Id) ? ms.Id : itemId;
    var playSessionId = (info && info.PlaySessionId) ? info.PlaySessionId : ('ps-' + Date.now());
    var preset = getJfQualityPreset(quality);
    var vBitrate = Math.max(500000, preset.maxBitrate - 128000);
    var container = getSafeDirectContainer(ms);

    var directUrl = buildJfDirectStreamUrl(itemId, mediaSourceId, container);
    var transcodingUrl = (ms && ms.TranscodingUrl) ? resolveJfAbsoluteUrl(ms.TranscodingUrl) : '';

    var progressiveMp4Url = jfAuth.serverUrl + '/Videos/' + encodeURIComponent(itemId) +
      '/stream.mp4?Static=false&MediaSourceId=' + encodeURIComponent(mediaSourceId) +
      '&PlaySessionId=' + encodeURIComponent(playSessionId) +
      '&DeviceId=' + encodeURIComponent(jfDeviceId) +
      '&VideoCodec=h264&AudioCodec=aac&VideoBitrate=' + vBitrate +
      '&AudioBitrate=128000&MaxWidth=' + preset.maxWidth +
      '&MaxHeight=' + preset.maxHeight + '&AudioChannels=2' +
      '&api_key=' + encodeURIComponent(jfAuth.token);

    if (typeof subtitleIdx === 'number' && subtitleIdx >= 0) {
      progressiveMp4Url += '&SubtitleStreamIndex=' + subtitleIdx + '&SubtitleMethod=Encode';
    }

    var rawList = [];
    function pushUnique(label, url) {
      if (!url) return;
      for (var i = 0; i < rawList.length; i++) {
        if (rawList[i].url === url) return;
      }
      rawList.push({ label: label, url: url });
    }

    var hasSubs = typeof subtitleIdx === 'number' && subtitleIdx >= 0;
    if (quality === 'direct' && !hasSubs) {
      pushUnique('Directo', directUrl);
      pushUnique('HLS', transcodingUrl);
      pushUnique('MP4', progressiveMp4Url);
    } else if (quality === 'auto' && ms && ms.SupportsDirectPlay && !hasSubs) {
      pushUnique('Directo', directUrl);
      pushUnique('HLS', transcodingUrl);
      pushUnique('MP4', progressiveMp4Url);
    } else {
      pushUnique(quality === '480p' ? 'HLS 480p' : 'HLS', transcodingUrl);
      pushUnique('MP4', progressiveMp4Url);
      if (ms && ms.SupportsDirectPlay) {
        pushUnique('Directo', directUrl);
      }
    }

    return rawList;
  }

  function tryPlayJfVideoCandidate(idx, seekSeconds) {
    if (!jfCurrentVideoState || !jfVideoEl) return;
    var list = jfCurrentVideoState.candidates || [];
    if (idx < 0 || idx >= list.length) return;

    var cand = list[idx];
    jfCurrentVideoState.candidateIdx = idx;
    pendingVideoSeekSec = seekSeconds || 0;

    if (jfVideoStatus) {
      jfVideoStatus.textContent = idx === 0
        ? ('Cargando video (' + cand.label + ')...')
        : ('Probando formato alternativo (' + cand.label + ')...');
      jfVideoStatus.style.display = 'block';
    }

    jfVideoEl.src = cand.url;
    jfVideoEl.load();
    var p = jfVideoEl.play();
    if (p && typeof p.then === 'function') {
      p.then(function() {
        if (jfCurrentVideoState && jfCurrentVideoState.candidateIdx === idx && jfVideoStatus) {
          jfVideoStatus.style.display = 'none';
        }
      }).catch(function(err) {
        if (SmartWall.Utils.isAutoplayBlockedError(err) && jfCurrentVideoState && jfCurrentVideoState.candidateIdx === idx && jfVideoStatus) {
          jfVideoStatus.textContent = 'Listo · Toca ▶ en el video para reproducir';
          jfVideoStatus.style.display = 'block';
        }
      });
    }
  }

  function stopPreviousJfEncoding(playSessionId) {
    if (!playSessionId || !jfAuth || !jfAuth.token) return;
    jfApiFetch('/Videos/ActiveEncodings?deviceId=' + encodeURIComponent(jfDeviceId) +
      '&playSessionId=' + encodeURIComponent(playSessionId), {
      method: 'DELETE'
    }).catch(function() {});
  }

  function loadVideoWithCurrentSettings(seekSeconds, populateSubs, keepPlayingDirect) {
    if (!jfCurrentVideoState || !jfVideoEl || !jfAuth || !jfAuth.token) return;
    var st = jfCurrentVideoState;
    var q = jfVideoQuality ? jfVideoQuality.value : 'direct';
    var subIdxRaw = jfVideoSubs ? parseInt(jfVideoSubs.value, 10) : -1;
    var subIdx = isNaN(subIdxRaw) ? -1 : subIdxRaw;
    jfWantAutoPlay = true;

    if (st.hasRequestedOnce && st.playSessionId && !keepPlayingDirect) {
      stopPreviousJfEncoding(st.playSessionId);
    }

    st.requestSeq = (st.requestSeq || 0) + 1;
    var reqSeq = st.requestSeq;
    st.hasRequestedOnce = true;

    if (!keepPlayingDirect && jfVideoStatus) {
      jfVideoStatus.textContent = 'Negociando formato con Jellyfin...';
      jfVideoStatus.style.display = 'block';
    }

    requestJfPlaybackInfo(st.itemId, q, subIdx, st.mediaSourceId !== st.itemId ? st.mediaSourceId : '')
      .then(function(info) {
        if (!jfCurrentVideoState || jfCurrentVideoState.requestSeq !== reqSeq) return;
        var ms = (info && Array.isArray(info.MediaSources) && info.MediaSources.length > 0) ? info.MediaSources[0] : null;
        if (ms && ms.Id) jfCurrentVideoState.mediaSourceId = ms.Id;
        if (info && info.PlaySessionId) jfCurrentVideoState.playSessionId = info.PlaySessionId;

        if (populateSubs && jfVideoSubs) {
          var subHtml = '<option value="-1" selected>Sin subtítulos</option>';
          var streams = (ms && Array.isArray(ms.MediaStreams)) ? ms.MediaStreams : [];
          for (var s = 0; s < streams.length; s++) {
            var stream = streams[s];
            if (stream.Type === 'Subtitle') {
              var label = stream.DisplayTitle || stream.Language || ('Subtítulo #' + stream.Index);
              subHtml += '<option value="' + stream.Index + '">' + SmartWall.Utils.escapeHtml(label) + '</option>';
            }
          }
          jfVideoSubs.innerHTML = subHtml;
          jfVideoSubs.value = '-1';
        }

        var fullCandidates = buildJfVideoCandidates(info, st.itemId, q, subIdx);
        if (keepPlayingDirect && jfCurrentVideoState.candidateIdx === 0) {
          var currentCand = (jfCurrentVideoState.candidates && jfCurrentVideoState.candidates[0])
            ? jfCurrentVideoState.candidates[0]
            : null;
          var merged = currentCand ? [currentCand] : [];
          for (var i = 0; i < fullCandidates.length; i++) {
            if (!currentCand || fullCandidates[i].url !== currentCand.url) {
              merged.push(fullCandidates[i]);
            }
          }
          jfCurrentVideoState.candidates = merged;
          return;
        }

        jfCurrentVideoState.candidates = fullCandidates;
        tryPlayJfVideoCandidate(0, seekSeconds);
      })
      .catch(function(err) {
        console.error('PlaybackInfo error:', err);
        if (!jfCurrentVideoState || jfCurrentVideoState.requestSeq !== reqSeq) return;
        if (!keepPlayingDirect) {
          jfCurrentVideoState.candidates = buildJfVideoCandidates(null, st.itemId, q, subIdx);
          tryPlayJfVideoCandidate(0, seekSeconds);
        }
      });
  }

  function openJfVideoPlayer(item) {
    if (!item || !jfAuth || !jfAuth.token || !modalJfVideo) return;

    if (core && core.isPlaying()) {
      core.pauseBackgroundAudio();
    }

    if (modalJellyfin) modalJellyfin.style.display = 'none';
    modalJfVideo.classList.remove('theater-mode');
    modalJfVideo.style.display = 'flex';
    if (jfVideoFloatingBar) jfVideoFloatingBar.style.display = 'none';

    var titleText = item.Name || 'Video Jellyfin';
    if (item.Type === 'Episode' && item.SeriesName) {
      titleText = item.SeriesName + ' · T' + (item.ParentIndexNumber || 1) + 'E' + (item.IndexNumber || 1) + ' · ' + titleText;
    }
    if (jfVideoTitle) jfVideoTitle.textContent = titleText;
    if (jfVideoQuality) jfVideoQuality.value = 'direct';
    if (jfVideoSubs) {
      jfVideoSubs.innerHTML = '<option value="-1" selected>Sin subtítulos</option>';
      jfVideoSubs.value = '-1';
    }
    if (jfVideoOpenWeb) {
      jfVideoOpenWeb.href = jfAuth.serverUrl + '/web/index.html#!/details?id=' + encodeURIComponent(item.Id);
      jfVideoOpenWeb.style.display = 'inline-block';
    }

    var resumeTicks = (item.UserData && item.UserData.PlaybackPositionTicks) ? item.UserData.PlaybackPositionTicks : 0;
    var resumeSec = resumeTicks > 300000000 ? Math.floor(resumeTicks / 10000000) : 0;

    if (resumeSec > 30 && jfVideoResumeBar && jfVideoResumeText) {
      jfVideoResumeText.textContent = 'Visto hasta ' + formatTicksDuration(resumeTicks);
      jfVideoResumeBar.style.display = 'flex';
    } else if (jfVideoResumeBar) {
      jfVideoResumeBar.style.display = 'none';
    }

    var initialContainer = getSafeDirectContainer({ Container: item.Container });
    var immediateDirectUrl = buildJfDirectStreamUrl(item.Id, item.Id, initialContainer);
    jfWantAutoPlay = true;

    jfCurrentVideoState = {
      itemId: item.Id,
      mediaSourceId: item.Id,
      playSessionId: '',
      resumeSec: resumeSec,
      candidates: immediateDirectUrl ? [{ label: 'Directo', url: immediateDirectUrl }] : [],
      candidateIdx: 0,
      requestSeq: 0,
      hasRequestedOnce: false
    };

    if (immediateDirectUrl) {
      tryPlayJfVideoCandidate(0, 0);
      loadVideoWithCurrentSettings(0, true, true);
    } else {
      loadVideoWithCurrentSettings(0, true, false);
    }
  }

  function closeJfVideoPlayer() {
    var st = jfCurrentVideoState;
    jfCurrentVideoState = null;
    pendingVideoSeekSec = 0;
    jfWantAutoPlay = false;

    document.documentElement.classList.remove('jf-native-video-fs');
    document.body.classList.remove('jf-native-video-fs');
    if (modalJfVideo) {
      modalJfVideo.classList.remove('theater-mode');
      modalJfVideo.style.display = 'none';
    }
    if (jfVideoFloatingBar) jfVideoFloatingBar.style.display = 'none';
    if (jfVideoResumeBar) jfVideoResumeBar.style.display = 'none';
    if (jfVideoStatus) jfVideoStatus.style.display = 'none';

    var posTicks = 0;
    if (jfVideoEl) {
      try {
        if (typeof jfVideoEl.webkitExitFullscreen === 'function') {
          jfVideoEl.webkitExitFullscreen();
        }
      } catch (e) {}
      if (jfVideoEl.currentTime && !isNaN(jfVideoEl.currentTime)) {
        posTicks = Math.floor(jfVideoEl.currentTime * 10000000);
      }
      jfVideoEl.pause();
      jfVideoEl.removeAttribute('src');
      jfVideoEl.load();
    }

    if (st && jfAuth && jfAuth.token) {
      jfApiFetch('/Sessions/Playing/Stopped', {
        method: 'POST',
        body: {
          ItemId: st.itemId,
          MediaSourceId: st.mediaSourceId,
          PlaySessionId: st.playSessionId,
          PositionTicks: posTicks
        }
      }).catch(function() {});

      if (st.playSessionId) {
        stopPreviousJfEncoding(st.playSessionId);
      }
    }
  }

  function syncJfVideoTextTracks() {
    if (!jfVideoEl || !jfVideoEl.textTracks) return;
    var selectedVal = jfVideoSubs ? jfVideoSubs.value : '-1';
    if (selectedVal === '-1') {
      for (var i = 0; i < jfVideoEl.textTracks.length; i++) {
        try {
          jfVideoEl.textTracks[i].mode = 'disabled';
        } catch (e) {}
      }
    }
  }

  function openJellyfinModal() {
    updateJfAuthUI();
    updateJfShuffleUI();
    if (modalJellyfin) modalJellyfin.style.display = 'flex';
    var hasAuth = Boolean(jfAuth && jfAuth.token && jfAuth.serverUrl);
    if (hasAuth && jfLoadedItems.length === 0) {
      loadJfCurrentView(0, false);
    } else if (!hasAuth && core && core.isRemoteMode() && !hasRequestedJfAuth) {
      hasRequestedJfAuth = true;
      core.sendSyncPayload({ type: 'cmd', action: 'get_jf_auth' });
    }
  }

  function fetchQueueForRemoteCommand(contextType, contextId, fallbackTrack, startTrackId, forceShuffle) {
    if (!jfAuth || !jfAuth.token || !jfAuth.userId) return;
    var uid = encodeURIComponent(jfAuth.userId);
    var path = '/Users/' + uid + '/Items?IncludeItemTypes=Audio&Recursive=true&SortBy=SortName&Limit=' + PAGE_LIMIT_SONGS;
    if (contextType === 'album' && contextId) {
      path = '/Users/' + uid + '/Items?ParentId=' + encodeURIComponent(contextId) + '&IncludeItemTypes=Audio&Recursive=true&SortBy=ParentIndexNumber,IndexNumber,SortName&Limit=200';
    } else if (contextType === 'playlist' && contextId) {
      path = '/Playlists/' + encodeURIComponent(contextId) + '/Items?UserId=' + uid + '&Limit=200';
    }

    jfApiFetch(path)
      .then(function(data) {
        var raw = (data && Array.isArray(data.Items)) ? data.Items : [];
        var tracks = raw
          .filter(function(it) { return it.Type === 'Audio'; })
          .map(function(it) { return normalizeJfTrackItem(it, fallbackTrack ? fallbackTrack.album : ''); });
        if (tracks.length > 0) {
          buildJfQueueAndPlay(tracks, startTrackId, forceShuffle, true, { type: contextType || 'songs', id: contextId || '', name: 'Jellyfin' });
        } else if (fallbackTrack) {
          buildJfQueueAndPlay([fallbackTrack], fallbackTrack.id, forceShuffle, true);
        }
      })
      .catch(function() {
        if (fallbackTrack) {
          buildJfQueueAndPlay([fallbackTrack], fallbackTrack.id, forceShuffle, true);
        }
      });
  }

  function playVideoByItemId(itemId) {
    if (!jfAuth || !jfAuth.token || !jfAuth.userId || !itemId) return;
    jfApiFetch('/Users/' + encodeURIComponent(jfAuth.userId) + '/Items/' + encodeURIComponent(itemId))
      .then(function(item) {
        if (item) openJfVideoPlayer(item);
      })
      .catch(function() {});
  }

  function resumeOrStart(fromRemote) {
    if (!core) return;
    var audioEl = core.getAudioElement();
    var currentSrc = audioEl ? (audioEl.getAttribute('src') || '') : '';
    if (currentJfTrack && currentSrc.indexOf('http') === 0) {
      var p = audioEl.play();
      if (p !== undefined) {
        p.then(function() {
          core.markAudioUnlocked();
          core.setPlayingState(true, getLiveLabel());
          core.publishState();
        }).catch(function() {
          startJfTrackStream(currentJfTrack, fromRemote);
        });
      } else {
        core.setPlayingState(true, getLiveLabel());
        core.publishState();
      }
    } else if (currentJfTrack) {
      startJfTrackStream(currentJfTrack, fromRemote);
    }
  }

  function init(coreApi) {
    core = coreApi;

    modalJellyfin = document.getElementById('modal-jellyfin');
    jfHeaderSub = document.getElementById('jf-header-sub');
    jfOpenWebLink = document.getElementById('jf-open-web-link');
    btnJfSettings = document.getElementById('btn-jf-settings');
    jfAuthPanel = document.getElementById('jf-auth-panel');
    inputJfUrl = document.getElementById('input-jf-url');
    inputJfUser = document.getElementById('input-jf-user');
    inputJfPass = document.getElementById('input-jf-pass');
    btnJfLogin = document.getElementById('btn-jf-login');
    btnJfRefresh = document.getElementById('btn-jf-refresh');
    btnJfLogout = document.getElementById('btn-jf-logout');
    jfAuthStatus = document.getElementById('jf-auth-status');
    jfBrowserPanel = document.getElementById('jf-browser-panel');
    jfTabs = document.getElementById('jf-tabs');
    jfMusicSubtabs = document.getElementById('jf-music-subtabs');
    btnJfBack = document.getElementById('btn-jf-back');
    jfBreadcrumb = document.getElementById('jf-breadcrumb');
    inputJfSearch = document.getElementById('input-jf-search');
    btnJfPlayAll = document.getElementById('btn-jf-play-all');
    btnJfShuffleAll = document.getElementById('btn-jf-shuffle-all');
    jfContent = document.getElementById('jf-content');
    btnJfLoadMore = document.getElementById('btn-jf-load-more');

    modalJfVideo = document.getElementById('modal-jf-video');
    btnJfVideoClose = document.getElementById('btn-jf-video-close');
    btnJfVideoTheater = document.getElementById('btn-jf-video-theater');
    jfVideoFloatingBar = document.getElementById('jf-video-floating-bar');
    btnJfVideoExitTheater = document.getElementById('btn-jf-video-exit-theater');
    btnJfVideoFloatClose = document.getElementById('btn-jf-video-float-close');
    jfVideoTitle = document.getElementById('jf-video-title');
    jfVideoQuality = document.getElementById('jf-video-quality');
    jfVideoSubs = document.getElementById('jf-video-subs');
    jfVideoOpenWeb = document.getElementById('jf-video-open-web');
    jfVideoResumeBar = document.getElementById('jf-video-resume-bar');
    jfVideoResumeText = document.getElementById('jf-video-resume-text');
    btnJfVideoResume = document.getElementById('btn-jf-video-resume');
    btnJfVideoDismissResume = document.getElementById('btn-jf-video-dismiss-resume');
    jfVideoStatus = document.getElementById('jf-video-status');
    jfVideoEl = document.getElementById('jf-video-el');

    loadSavedJfState();
    updateJellyfinTileStatusUI();
    updateJfAuthUI();

    if (jfVideoEl) {
      try {
        if (jfVideoEl.textTracks && typeof jfVideoEl.textTracks.addEventListener === 'function') {
          jfVideoEl.textTracks.addEventListener('addtrack', syncJfVideoTextTracks);
        }
      } catch (e) {}

      jfVideoEl.addEventListener('webkitbeginfullscreen', function() {
        document.documentElement.classList.add('jf-native-video-fs');
        document.body.classList.add('jf-native-video-fs');
      });

      jfVideoEl.addEventListener('webkitendfullscreen', function() {
        document.documentElement.classList.remove('jf-native-video-fs');
        document.body.classList.remove('jf-native-video-fs');
        syncJfVideoTextTracks();
      });

      jfVideoEl.addEventListener('loadedmetadata', function() {
        syncJfVideoTextTracks();
        setTimeout(syncJfVideoTextTracks, 350);
        if (pendingVideoSeekSec > 0) {
          var target = pendingVideoSeekSec;
          pendingVideoSeekSec = 0;
          try { jfVideoEl.currentTime = target; } catch (e) {}
        }
        tryJfAutoPlayIfWanted();
      });

      jfVideoEl.addEventListener('loadeddata', function() {
        syncJfVideoTextTracks();
        tryJfAutoPlayIfWanted();
      });

      jfVideoEl.addEventListener('playing', function() {
        jfWantAutoPlay = false;
        syncJfVideoTextTracks();
        if (jfVideoStatus) jfVideoStatus.style.display = 'none';
      });

      jfVideoEl.addEventListener('canplay', function() {
        syncJfVideoTextTracks();
        tryJfAutoPlayIfWanted();
        if (jfVideoStatus && !jfVideoEl.paused) jfVideoStatus.style.display = 'none';
      });

      jfVideoEl.addEventListener('error', function() {
        var src = jfVideoEl.getAttribute('src') || '';
        if (!jfCurrentVideoState || src.indexOf('http') !== 0) return;

        var list = jfCurrentVideoState.candidates || [];
        var nextIdx = (jfCurrentVideoState.candidateIdx || 0) + 1;
        if (nextIdx < list.length) {
          tryPlayJfVideoCandidate(nextIdx, pendingVideoSeekSec);
          return;
        }

        var code = jfVideoEl.error ? jfVideoEl.error.code : 0;
        if (jfVideoStatus) {
          jfVideoStatus.textContent = 'No se pudo reproducir (código ' + code + ') · Prueba 480p o "↗ Web".';
          jfVideoStatus.style.display = 'block';
        }

        fetch(src, { method: 'HEAD' })
          .then(function(res) {
            if (jfCurrentVideoState && jfVideoStatus && !res.ok) {
              jfVideoStatus.textContent = 'No se pudo reproducir (código ' + code + ' · HTTP ' + res.status + ') · Prueba 480p o "↗ Web".';
            }
          })
          .catch(function() {});
      });
    }

    if (btnJfVideoClose) btnJfVideoClose.addEventListener('click', closeJfVideoPlayer);
    if (btnJfVideoFloatClose) btnJfVideoFloatClose.addEventListener('click', closeJfVideoPlayer);
    if (btnJfVideoTheater) {
      btnJfVideoTheater.addEventListener('click', function() {
        if (modalJfVideo) modalJfVideo.classList.add('theater-mode');
        if (jfVideoFloatingBar) jfVideoFloatingBar.style.display = 'flex';
      });
    }
    if (btnJfVideoExitTheater) {
      btnJfVideoExitTheater.addEventListener('click', function() {
        if (modalJfVideo) modalJfVideo.classList.remove('theater-mode');
        if (jfVideoFloatingBar) jfVideoFloatingBar.style.display = 'none';
      });
    }
    if (jfVideoQuality) {
      jfVideoQuality.addEventListener('change', function() {
        var cur = (jfVideoEl && jfVideoEl.currentTime) ? Math.floor(jfVideoEl.currentTime) : 0;
        loadVideoWithCurrentSettings(cur, false);
      });
    }
    if (jfVideoSubs) {
      jfVideoSubs.addEventListener('change', function() {
        var cur = (jfVideoEl && jfVideoEl.currentTime) ? Math.floor(jfVideoEl.currentTime) : 0;
        loadVideoWithCurrentSettings(cur, false);
      });
    }
    if (btnJfVideoResume) {
      btnJfVideoResume.addEventListener('click', function() {
        if (!jfCurrentVideoState || !jfCurrentVideoState.resumeSec) return;
        var target = jfCurrentVideoState.resumeSec;
        if (jfVideoResumeBar) jfVideoResumeBar.style.display = 'none';
        if (jfVideoEl && jfVideoEl.readyState >= 1) {
          try {
            jfVideoEl.currentTime = target;
            jfVideoEl.play();
          } catch (e) {
            pendingVideoSeekSec = target;
          }
        } else {
          pendingVideoSeekSec = target;
        }
      });
    }
    if (btnJfVideoDismissResume) {
      btnJfVideoDismissResume.addEventListener('click', function() {
        if (jfVideoResumeBar) jfVideoResumeBar.style.display = 'none';
      });
    }

    var btnJellyfinTile = document.getElementById('btn-jellyfin-tile');
    if (btnJellyfinTile) btnJellyfinTile.addEventListener('click', openJellyfinModal);
    var btnRemoteJellyfin = document.getElementById('btn-remote-jellyfin');
    if (btnRemoteJellyfin) btnRemoteJellyfin.addEventListener('click', openJellyfinModal);
    var btnRemoteJellyfinTile = document.getElementById('btn-remote-jellyfin-tile');
    if (btnRemoteJellyfinTile) btnRemoteJellyfinTile.addEventListener('click', openJellyfinModal);

    if (btnJfSettings) {
      btnJfSettings.addEventListener('click', function() {
        if (!jfAuthPanel) return;
        var isHidden = jfAuthPanel.style.display === 'none';
        jfAuthPanel.style.display = isHidden ? 'block' : 'none';
      });
    }

    if (btnJfLogin) {
      btnJfLogin.addEventListener('click', function() {
        loginJellyfin(
          inputJfUrl ? inputJfUrl.value : '',
          inputJfUser ? inputJfUser.value : '',
          inputJfPass ? inputJfPass.value : ''
        );
      });
    }

    if (inputJfPass) {
      inputJfPass.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          loginJellyfin(
            inputJfUrl ? inputJfUrl.value : '',
            inputJfUser ? inputJfUser.value : '',
            inputJfPass.value
          );
        }
      });
    }

    if (btnJfRefresh) {
      btnJfRefresh.addEventListener('click', function() {
        loadJfCurrentView(0, false);
      });
    }

    if (btnJfLogout) {
      btnJfLogout.addEventListener('click', function() {
        var prevUrl = (jfAuth && jfAuth.serverUrl) ? jfAuth.serverUrl : '';
        saveJfAuth(null);
        jfLoadedItems = [];
        jfCurrentViewTracks = [];
        jfNavStack = [];
        if (inputJfUrl) inputJfUrl.value = prevUrl;
        if (jfAuthStatus) {
          jfAuthStatus.textContent = 'Sesión cerrada.';
          jfAuthStatus.style.color = 'rgba(235, 235, 245, 0.6)';
        }
        if (core && !core.isRemoteMode()) core.publishState();
      });
    }

    if (jfTabs) {
      var tabPills = jfTabs.querySelectorAll('.filter-pill');
      for (var tp = 0; tp < tabPills.length; tp++) {
        (function(pill) {
          pill.addEventListener('click', function() {
            for (var x = 0; x < tabPills.length; x++) tabPills[x].classList.remove('active');
            pill.classList.add('active');
            activeJfTab = pill.getAttribute('data-jftab') || 'movies';
            jfNavStack = [];
            jfActiveQuery = '';
            if (inputJfSearch) inputJfSearch.value = '';
            loadJfCurrentView(0, false);
          });
        })(tabPills[tp]);
      }
    }

    if (jfMusicSubtabs) {
      var subPills = jfMusicSubtabs.querySelectorAll('.jf-subtab-pill');
      for (var sp = 0; sp < subPills.length; sp++) {
        (function(pill) {
          pill.addEventListener('click', function() {
            for (var y = 0; y < subPills.length; y++) subPills[y].classList.remove('active');
            pill.classList.add('active');
            activeJfMusicSub = pill.getAttribute('data-jfmusicsub') || 'albums';
            jfNavStack = [];
            jfActiveQuery = '';
            if (inputJfSearch) inputJfSearch.value = '';
            loadJfCurrentView(0, false);
          });
        })(subPills[sp]);
      }
    }

    if (btnJfBack) {
      btnJfBack.addEventListener('click', function() {
        if (jfNavStack.length > 0) {
          jfNavStack.pop();
          loadJfCurrentView(0, false);
        }
      });
    }

    if (inputJfSearch) {
      inputJfSearch.addEventListener('input', function() {
        if (jfSearchTimer) clearTimeout(jfSearchTimer);
        var val = String(inputJfSearch.value || '').trim();
        jfSearchTimer = setTimeout(function() {
          jfActiveQuery = val;
          loadJfCurrentView(0, false);
        }, 360);
      });
    }

    if (btnJfPlayAll) {
      btnJfPlayAll.addEventListener('click', function() {
        if (jfCurrentViewTracks.length === 0) return;
        var top = jfNavStack.length > 0 ? jfNavStack[jfNavStack.length - 1] : null;
        if (core.isRemoteMode()) {
          if (modalJellyfin) modalJellyfin.style.display = 'none';
          core.setRemoteStatusPreview(null, 'Iniciando música Jellyfin en el iPad...');
          core.sendSyncPayload({
            type: 'cmd',
            action: 'jf_play_playlist',
            contextType: top ? top.kind : 'songs',
            contextId: top ? top.id : '',
            name: top ? top.title : 'Música Jellyfin',
            shuffle: jfShuffle
          });
        } else {
          buildJfQueueAndPlay(jfCurrentViewTracks, null, jfShuffle, false, {
            type: top ? top.kind : 'songs',
            id: top ? top.id : '',
            name: top ? top.title : 'Música Jellyfin'
          });
        }
      });
    }

    if (btnJfShuffleAll) {
      btnJfShuffleAll.addEventListener('click', function() {
        if (core.isRemoteMode()) {
          jfShuffle = !jfShuffle;
          updateJfShuffleUI();
          core.sendSyncPayload({ type: 'cmd', action: 'jf_toggle_shuffle' });
        } else {
          toggleJfShuffleState();
        }
      });
    }

    if (btnJfLoadMore) {
      btnJfLoadMore.addEventListener('click', function() {
        loadJfCurrentView(jfLoadedItems.length, true);
      });
    }
  }

  SmartWall.Jellyfin = {
    init: init,
    openModal: openJellyfinModal,
    updateTileStatusUI: updateJellyfinTileStatusUI,
    getLiveLabel: getLiveLabel,
    getSubtitle: getJfTrackSubtitle,
    isShuffle: function() { return jfShuffle; },
    setShuffleFromRemoteState: function(val) {
      jfShuffle = Boolean(val);
      updateJfShuffleUI();
    },
    hasAuth: function() { return Boolean(jfAuth && jfAuth.token && jfAuth.serverUrl); },
    getAuth: function() { return jfAuth; },
    applyRemoteAuth: function(authObj, openAndLoadIfModalVisible) {
      saveJfAuth(authObj);
      if (openAndLoadIfModalVisible && modalJellyfin && modalJellyfin.style.display === 'flex' && jfLoadedItems.length === 0) {
        loadJfCurrentView(0, false);
      }
    },
    requestRemoteAuthIfNeeded: function() {
      if ((!jfAuth || !jfAuth.token) && !hasRequestedJfAuth && core) {
        hasRequestedJfAuth = true;
        core.sendSyncPayload({ type: 'cmd', action: 'get_jf_auth' });
      }
    },
    getCurrentTrack: function() { return currentJfTrack; },
    resetConsecutiveErrors: function() { jfConsecutiveErrors = 0; },
    fetchQueueForRemoteCommand: fetchQueueForRemoteCommand,
    playVideoByItemId: playVideoByItemId,
    playNext: playNextJfTrack,
    playPrev: playPrevJfTrack,
    toggleShuffle: toggleJfShuffleState,
    resumeOrStart: resumeOrStart,
    handleAudioError: handleAudioError
  };
})(window);
