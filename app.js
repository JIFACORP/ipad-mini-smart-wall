// SMART WALL · APPLE IPADOS DESIGN · TEMUCO, CHILE
// Compatible con iPad Mini 2 (iOS 12.5.7 Safari)
// Incluye: 19 Radios Chilenas, 3 Últimas Elegidas, Clima Mañana, Bluetooth Guide & Smart Connect

(function() {
  'use strict';

  // ==========================================
  // 0. CATÁLOGO VERIFICADO DE 19 RADIOS CHILENAS (HTTPS)
  // ==========================================
  const RADIO_CATALOG = [
    {
      id: 'adn',
      name: 'Radio ADN',
      mono: 'ADN',
      dial: '91.7 FM',
      sub: 'Noticias & Deportes',
      cat: 'news',
      color: '#ff3b30',
      url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/ADNAAC.aac'
    },
    {
      id: 'biobio_temuco',
      name: 'Bío-Bío Temuco',
      mono: 'BÍO',
      dial: '88.1 FM',
      sub: 'Local Temuco & Araucanía',
      cat: 'news',
      color: '#0a84ff',
      url: 'https://unlimited3-cl.dps.live/biobiotemuco/mp3/icecast.audio'
    },
    {
      id: 'biobio',
      name: 'Bío-Bío Nacional',
      mono: 'BÍO',
      dial: '99.7 FM',
      sub: 'Noticias y Opinión',
      cat: 'news',
      color: '#0066cc',
      url: 'https://unlimited3-cl.dps.live/biobiosantiago/mp3/icecast.audio'
    },
    {
      id: 'cooperativa',
      name: 'Cooperativa',
      mono: 'COOP',
      dial: '93.3 FM',
      sub: 'Noticias & País',
      cat: 'news',
      color: '#30d158',
      url: 'https://unlimited3-cl.dps.live/cooperativafm/mp3/icecast.audio'
    },
    {
      id: 'futuro',
      name: 'Radio Futuro',
      mono: 'FUT',
      dial: '88.9 FM',
      sub: 'La Radio del Rock',
      cat: 'rock',
      color: '#ff9f0a',
      url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/FUTUROAAC.aac'
    },
    {
      id: 'rockpop',
      name: 'Rock & Pop',
      mono: 'R&P',
      dial: '94.1 FM',
      sub: 'Rock, Pop & Alternativo',
      cat: 'rock',
      color: '#bf5af2',
      url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/ROCK_AND_POPAAC.aac'
    },
    {
      id: 'sonar',
      name: 'Sonar FM',
      mono: 'SNR',
      dial: '105.3 FM',
      sub: 'Rock & Actualidad',
      cat: 'rock',
      color: '#ff453a',
      url: 'https://mdstrm.com/audio/5c915724519bce27671c4d15/icecast.audio'
    },
    {
      id: 'concierto',
      name: 'Concierto',
      mono: 'CON',
      dial: '88.5 FM',
      sub: 'Clásicos 80s & 90s',
      cat: 'classics',
      color: '#5e5ce6',
      url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/CONCIERTOAAC.aac'
    },
    {
      id: 'universo',
      name: 'Radio Universo',
      mono: 'UNI',
      dial: '93.7 FM',
      sub: 'Clásicos Anglo',
      cat: 'classics',
      color: '#64d2ff',
      url: 'https://unlimited3-cl.dps.live/universo/mp3/icecast.audio'
    },
    {
      id: 'retro80',
      name: 'La Retro 80s',
      mono: '80s',
      dial: 'Online',
      sub: 'Éxitos de los 80s',
      cat: 'classics',
      color: '#ff375f',
      url: 'https://s2.radio.co/s9ecef4f68/listen'
    },
    {
      id: 'playfm',
      name: 'Play FM',
      mono: 'PLAY',
      dial: '100.9 FM',
      sub: 'Pop & Anglo',
      cat: 'pop',
      color: '#ff2d55',
      url: 'https://mdstrm.com/audio/5c8d6406f98fbf269f57c82c/icecast.audio'
    },
    {
      id: 'los40',
      name: 'LOS40 Chile',
      mono: '40',
      dial: '101.7 FM',
      sub: 'Hits & Música Urbana',
      cat: 'pop',
      color: '#ff9500',
      url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/LOS40_CHILEAAC.aac'
    },
    {
      id: 'fmokey',
      name: 'FM Okey',
      mono: 'OKEY',
      dial: '97.7 FM',
      sub: 'Pop & Éxitos',
      cat: 'pop',
      color: '#32ade6',
      url: 'https://streaming.fmokey.cl/moviles.mp3'
    },
    {
      id: 'digital',
      name: 'Digital FM',
      mono: 'DIG',
      dial: '91.1 FM',
      sub: 'Pop & Regional',
      cat: 'pop',
      color: '#00c7be',
      url: 'https://unlimited11-cl.dps.live/digitalfm/aac/icecast.audio'
    },
    {
      id: 'fmdos',
      name: 'FM Dos',
      mono: 'FM2',
      dial: '98.5 FM',
      sub: 'Romántica & Pop',
      cat: 'pop',
      color: '#ff375f',
      url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/FMDOSAAC.aac'
    },
    {
      id: 'pudahuel',
      name: 'Radio Pudahuel',
      mono: 'PUD',
      dial: '90.5 FM',
      sub: 'Baladas, Latina & Aseo',
      cat: 'classics',
      cats: ['classics', 'aseo'],
      color: '#ff6961',
      url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/PUDAHUELAAC.aac'
    },
    {
      id: 'imagina',
      name: 'Radio Imagina',
      mono: 'IMG',
      dial: '88.1 FM',
      sub: 'Clásicos & Melódica',
      cat: 'classics',
      color: '#ac8e68',
      url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/IMAGINAAAC.aac'
    },
    {
      id: 'activa',
      name: 'Radio Activa',
      mono: 'ACT',
      dial: '92.5 FM',
      sub: 'Fiesta, Tropical & Aseo',
      cat: 'pop',
      cats: ['pop', 'aseo'],
      color: '#e5a900',
      url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/ACTIVAAAC.aac'
    },
    {
      id: '13c',
      name: '13c Radio',
      mono: '13c',
      dial: '102.1 FM',
      sub: 'Cultura & Conversación',
      cat: 'news',
      color: '#636366',
      url: 'https://mdstrm.com/audio/5c915497c6fd7c085b29169d/icecast.audio'
    },
    // === FAMOSAS EN CHILE · MÚSICA DE TODOS LOS TIEMPOS ===
    {
      id: 'conquistador',
      name: 'El Conquistador',
      mono: 'CONQ',
      dial: '91.3 FM',
      sub: 'Clásicos de Todos los Tiempos',
      cat: 'classics',
      color: '#b58900',
      url: 'https://stream10.usastreams.com/9314/stream'
    },
    {
      id: 'infinita',
      name: 'Radio Infinita',
      mono: 'INF',
      dial: '100.1 FM',
      sub: 'Clásicos Anglo & Actualidad',
      cat: 'classics',
      color: '#3a86ff',
      url: 'https://mdstrm.com/audio/639b791cea22540890cd1d8b/icecast.audio'
    },
    {
      id: 'romantica',
      name: 'Romántica FM',
      mono: 'ROM',
      dial: '104.1 FM',
      sub: 'Éxitos Latinos de Siempre',
      cat: 'classics',
      cats: ['classics', 'aseo'],
      color: '#e63946',
      url: 'https://mdstrm.com/audio/639b78f7ff35df084fa7f964/icecast.audio'
    },
    {
      id: 'club80',
      name: 'Radio Club 80 Chile',
      mono: 'CL80',
      dial: 'Chile',
      sub: '80s & 90s de Todos los Tiempos',
      cat: 'classics',
      color: '#9b5de5',
      url: 'https://stream.radioclub80.cl:8002/clasicos80.mp3'
    },
    {
      id: 'awesome_80s',
      name: '181.FM · Clásicos 80s',
      mono: 'HITS',
      dial: '24/7',
      sub: 'Himnos Anglo de Todos los Tiempos',
      cat: 'classics',
      color: '#f15bb5',
      url: 'https://listen.181fm.com/181-awesome80s_128k.mp3'
    },
    // === RADIOS PARA HACER ASEO (FIESTA, CUMBIA & ENERGÍA) ===
    {
      id: 'corazon',
      name: 'Radio Corazón',
      mono: 'COR',
      dial: '101.3 FM',
      sub: 'Cumbia, Fiesta & Hacer Aseo',
      cat: 'aseo',
      color: '#ff2a55',
      url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/CORAZONAAC.aac'
    },
    {
      id: 'carnaval',
      name: 'Radio Carnaval',
      mono: 'CARN',
      dial: 'FM Chile',
      sub: 'Bailables, Tropical & Hacer Aseo',
      cat: 'aseo',
      color: '#ff7b00',
      url: 'https://sonando-us.digitalproserver.com/carnaval_antofagasta.aac'
    },
    {
      id: 'dance_90s',
      name: '90s Dance Fiesta',
      mono: '90s',
      dial: '24/7',
      sub: 'Eurodance 90s Full Energía',
      cat: 'aseo',
      cats: ['aseo', 'electronic'],
      color: '#00bbf9',
      url: 'https://listen.181fm.com/181-90sdance_128k.mp3'
    },
    // === RADIOS DE CAFETERÍA (COFFEEHOUSE & BOSSA NOVA) ===
    {
      id: 'coffee_music',
      name: 'Coffeehouse Radio',
      mono: '☕',
      dial: '24/7',
      sub: 'Acústico & Pop Suave de Cafetería',
      cat: 'cafe',
      color: '#8d5524',
      url: 'https://mp3channels.webradio.de/coffee'
    },
    {
      id: 'ella_bossa',
      name: 'Café Bossa Nova',
      mono: 'BOSS',
      dial: '24/7',
      sub: 'Bossa Nova & Jazz de Cafetería',
      cat: 'cafe',
      cats: ['cafe', 'jazz_blues'],
      color: '#b07d62',
      url: 'https://stream.ella-radio.de/ella-smooth-bossa-nova/mp3-192/'
    },
    {
      id: 'radioart_bossa',
      name: 'Smooth Bossa Café',
      mono: 'CAFÉ',
      dial: '24/7',
      sub: 'Ambiente Relajado de Café',
      cat: 'cafe',
      color: '#6f4e37',
      url: 'https://live.radioart.com/fSmooth_bossa_nova.mp3'
    },
    // === ELECTRÓNICA (ESTILO ARMIN VAN BUUREN, TIËSTO & TRANCE) ===
    {
      id: 'amsterdam_trance',
      name: 'Amsterdam Trance',
      mono: 'ASOT',
      dial: '1.FM',
      sub: 'Trance · Estilo Armin & Tiësto',
      cat: 'electronic',
      color: '#7209b7',
      url: 'https://strm112.1.fm/atr_mobile_mp3'
    },
    {
      id: 'energy_98',
      name: 'Energy 98 EDM',
      mono: 'EDM',
      dial: '24/7',
      sub: 'Vocal Trance, Club & Tiësto Vibes',
      cat: 'electronic',
      color: '#4361ee',
      url: 'https://listen.181fm.com/181-energy98_128k.mp3'
    },
    {
      id: 'dance_wave',
      name: 'Dance Wave!',
      mono: 'WAVE',
      dial: '24/7',
      sub: 'Dance, Progressive & Festival Hits',
      cat: 'electronic',
      cats: ['electronic', 'aseo'],
      color: '#00b4d8',
      url: 'https://dancewave.online/dance.mp3'
    },
    // === JAZZ & BLUES 24/7 ===
    {
      id: 'swiss_jazz',
      name: 'Radio Swiss Jazz',
      mono: 'JAZZ',
      dial: '24/7',
      sub: 'Jazz Clásico & Contemporáneo',
      cat: 'jazz_blues',
      color: '#d4a373',
      url: 'https://stream.srg-ssr.ch/m/rsj/mp3_128'
    },
    {
      id: 'smooth_jazz',
      name: '181.FM Smooth Jazz',
      mono: 'SAX',
      dial: '24/7',
      sub: 'Saxo & Smooth Jazz Todo el Día',
      cat: 'jazz_blues',
      cats: ['jazz_blues', 'cafe'],
      color: '#bc6c25',
      url: 'https://listen.181fm.com/181-breeze_128k.mp3'
    },
    {
      id: 'true_blues',
      name: '181.FM True Blues',
      mono: 'BLUE',
      dial: '24/7',
      sub: 'Blues 24/7 (B.B. King, Clapton)',
      cat: 'jazz_blues',
      color: '#1d3557',
      url: 'https://listen.181fm.com/181-blues_128k.mp3'
    },
    // === MÚSICA CLÁSICA 24/7 ===
    {
      id: 'beethoven',
      name: 'Radio Beethoven',
      mono: 'BTH',
      dial: '97.7 FM',
      sub: 'Música Clásica · Chile',
      cat: 'classical',
      color: '#7f5539',
      url: 'https://unlimited4-us.dps.live/beethovenfm/aac/icecast.audio'
    },
    {
      id: 'swiss_classic',
      name: 'Radio Swiss Classic',
      mono: '🎻',
      dial: '24/7',
      sub: 'Sinfónica & Clásica Sin Cortes',
      cat: 'classical',
      color: '#9c6644',
      url: 'https://stream.srg-ssr.ch/m/rsc_de/mp3_128'
    },
    {
      id: 'classical_181',
      name: '181.FM Clásica',
      mono: 'CLAS',
      dial: '24/7',
      sub: 'Mozart, Bach, Chopin & Vivaldi',
      cat: 'classical',
      color: '#6c757d',
      url: 'https://listen.181fm.com/181-classical_128k.mp3'
    },
    // === NAVIDAD ===
    {
      id: 'navidad_mix',
      name: 'Radio Navidad',
      mono: '🎄',
      dial: 'Online',
      sub: '181.FM · Clásicos de Navidad',
      cat: 'xmas',
      color: '#d70015',
      url: 'https://listen.181fm.com/181-xtraditional_128k.mp3'
    }
  ];

  const STATIONS_MAP = {};
  RADIO_CATALOG.forEach(function(st) {
    STATIONS_MAP[st.id] = st;
  });

  // ==========================================
  // 1. UTILIDADES Y CONFIGURACIÓN DE SALA
  // ==========================================
  function getQueryParam(name) {
    const search = window.location.search;
    if (!search || search.length < 2) return null;
    const pairs = search.substring(1).split('&');
    for (let i = 0; i < pairs.length; i++) {
      const parts = pairs[i].split('=');
      if (decodeURIComponent(parts[0]) === name) {
        return parts.length > 1 ? decodeURIComponent(parts[1]) : '';
      }
    }
    return null;
  }

  function generateRoomCode() {
    const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  function sanitizeRoomCode(raw) {
    return String(raw || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').substring(0, 20);
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  const myClientId = 'cli_' + Math.random().toString(36).substring(2, 9);
  let hostRoomId = localStorage.getItem('smartwall_room_id');
  if (!hostRoomId) {
    hostRoomId = generateRoomCode();
    localStorage.setItem('smartwall_room_id', hostRoomId);
  }

  const urlControlParam = getQueryParam('control');
  let isRemoteMode = false;
  let activeRoomId = hostRoomId;

  if (urlControlParam) {
    const cleanParam = sanitizeRoomCode(urlControlParam);
    if (cleanParam) {
      isRemoteMode = true;
      activeRoomId = cleanParam;
      localStorage.setItem('smartwall_remote_room', cleanParam);
    }
  }

  // ==========================================
  // 2. RELOJ STANDBY APPLE
  // ==========================================
  const elHours = document.getElementById('clock-hours');
  const elMinutes = document.getElementById('clock-minutes');
  const elSeconds = document.getElementById('clock-seconds');
  const elDate = document.getElementById('date-display');
  const elGreeting = document.getElementById('greeting-text');

  const diasSemana = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const meses = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
  ];

  function updateClock() {
    if (isRemoteMode) return;
    const now = new Date();
    elHours.textContent = pad2(now.getHours());
    elMinutes.textContent = pad2(now.getMinutes());
    elSeconds.textContent = pad2(now.getSeconds());

    const diaNombre = diasSemana[now.getDay()];
    const diaNum = now.getDate();
    const mesNombre = meses[now.getMonth()];

    elDate.textContent = diaNombre + ', ' + diaNum + ' de ' + mesNombre;

    const currentHour = now.getHours();
    if (currentHour >= 6 && currentHour < 12) {
      elGreeting.textContent = 'Buenos días';
    } else if (currentHour >= 12 && currentHour < 20) {
      elGreeting.textContent = 'Buenas tardes';
    } else {
      elGreeting.textContent = 'Buenas noches';
    }
  }

  setInterval(updateClock, 1000);
  updateClock();

  // ==========================================
  // 3. CLIMA APPLE WEATHER (HOY + MAÑANA + 2 DÍAS)
  // ==========================================
  const LAT_TEMUCO = -38.7397;
  const LON_TEMUCO = -72.5986;

  const elWidgetWeather = document.getElementById('widget-weather');
  const elTemp = document.getElementById('weather-temp');
  const elApparent = document.getElementById('weather-apparent');
  const elDesc = document.getElementById('weather-desc');
  const elHumidity = document.getElementById('weather-humidity');
  const elWind = document.getElementById('weather-wind');
  const elMinMax = document.getElementById('weather-minmax');
  const elIcon = document.getElementById('weather-icon');
  const elForecast = document.getElementById('weather-forecast');

  function getAppleWeatherIcon(code, isDay, size) {
    const s = size || 64;
    if (code === 0) {
      if (isDay) {
        return {
          text: 'Despejado',
          svg: '<svg viewBox="0 0 64 64" width="' + s + '" height="' + s + '" fill="none">' +
            '<circle cx="32" cy="32" r="14" fill="#ffd60a"/>' +
            '<circle cx="32" cy="32" r="20" fill="#ffd60a" opacity="0.22"/>' +
            '<path d="M32 6v5M32 53v5M6 32h5M53 32h5M13.6 13.6l3.6 3.6M46.8 46.8l3.6 3.6M13.6 50.4l3.6-3.6M46.8 17.2l3.6-3.6" stroke="#ffd60a" stroke-width="3.5" stroke-linecap="round"/>' +
            '</svg>'
        };
      }
      return {
        text: 'Despejado',
        svg: '<svg viewBox="0 0 64 64" width="' + s + '" height="' + s + '" fill="none">' +
          '<path d="M43 38.5A16 16 0 0 1 25.5 21a15.8 15.8 0 0 1 2.2-8.1A17 17 0 1 0 51.1 36.3a15.8 15.8 0 0 1-8.1 2.2z" fill="#e5e7eb"/>' +
          '<circle cx="46" cy="18" r="2" fill="#ffd60a"/>' +
          '</svg>'
      };
    } else if (code === 1 || code === 2) {
      return {
        text: code === 1 ? 'Mayormente despejado' : 'Parcialmente nublado',
        svg: '<svg viewBox="0 0 64 64" width="' + s + '" height="' + s + '" fill="none">' +
          (isDay
            ? '<circle cx="24" cy="24" r="10.5" fill="#ffd60a"/><circle cx="24" cy="24" r="14" fill="#ffd60a" opacity="0.2"/>'
            : '<path d="M28 28a10 10 0 0 1-10-10 10 10 0 0 1 1.5-5.2A11 11 0 1 0 33.2 26.5 10 10 0 0 1 28 28z" fill="#d1d5db"/>') +
          '<path d="M46 47H21a10 10 0 0 1-1.5-19.8A13.5 13.5 0 0 1 46 30a8.5 8.5 0 0 1 0 17z" fill="#f3f4f6" opacity="0.94"/>' +
          '</svg>'
      };
    } else if (code === 3) {
      return {
        text: 'Nublado',
        svg: '<svg viewBox="0 0 64 64" width="' + s + '" height="' + s + '" fill="none">' +
          '<path d="M49 40H26a8 8 0 0 1-1.2-15.9A11 11 0 0 1 46.5 26a7 7 0 0 1 2.5 14z" fill="#9ca3af" opacity="0.55"/>' +
          '<path d="M46 48H20a10 10 0 0 1-1.5-19.8A13.5 13.5 0 0 1 45 31a8.5 8.5 0 0 1 1 17z" fill="#e5e7eb"/>' +
          '</svg>'
      };
    } else if (code >= 45 && code <= 48) {
      return {
        text: 'Niebla / Neblina',
        svg: '<svg viewBox="0 0 64 64" width="' + s + '" height="' + s + '" fill="none">' +
          '<path d="M46 36H20a9 9 0 0 1-1.4-17.8A12.5 12.5 0 0 1 45 21a7.5 7.5 0 0 1 1 15z" fill="#d1d5db" opacity="0.85"/>' +
          '<path d="M14 43h36M18 50h28" stroke="#9ca3af" stroke-width="4" stroke-linecap="round"/>' +
          '</svg>'
      };
    } else if ((code >= 51 && code <= 55) || (code >= 61 && code <= 65) || (code >= 80 && code <= 82)) {
      const label = code <= 55 ? 'Llovizna' : (code >= 63 || code >= 81 ? 'Lluvia' : 'Lluvia débil');
      return {
        text: label,
        svg: '<svg viewBox="0 0 64 64" width="' + s + '" height="' + s + '" fill="none">' +
          '<path d="M46 39H20a9.5 9.5 0 0 1-1.4-18.8A13 13 0 0 1 45 23a8 8 0 0 1 1 16z" fill="#cbd5e1"/>' +
          '<path d="M22 45l-2 7M31 45l-2 7M40 45l-2 7" stroke="#64d2ff" stroke-width="3.5" stroke-linecap="round"/>' +
          '</svg>'
      };
    } else if (code >= 95) {
      return {
        text: 'Tormenta',
        svg: '<svg viewBox="0 0 64 64" width="' + s + '" height="' + s + '" fill="none">' +
          '<path d="M46 37H20a9.5 9.5 0 0 1-1.4-18.8A13 13 0 0 1 45 21a8 8 0 0 1 1 16z" fill="#94a3b8"/>' +
          '<path d="M33 38l-5 9h6l-3 9 10-11h-6l4-7h-6z" fill="#ffd60a"/>' +
          '</svg>'
      };
    }
    return {
      text: 'Nuboso',
      svg: '<svg viewBox="0 0 64 64" width="' + s + '" height="' + s + '" fill="none">' +
        '<path d="M46 46H20a10 10 0 0 1-1.5-19.8A13.5 13.5 0 0 1 45 29a8.5 8.5 0 0 1 1 17z" fill="#d1d5db"/>' +
        '</svg>'
    };
  }

  function fetchWeather() {
    if (isRemoteMode) return;
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + LAT_TEMUCO +
      '&longitude=' + LON_TEMUCO +
      '&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m' +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=4&timezone=America%2FSantiago';

    fetch(url)
      .then(function(res) {
        if (!res.ok) throw new Error('Error clima');
        return res.json();
      })
      .then(function(data) {
        if (!data || !data.current) return;

        const current = data.current;
        const daily = data.daily;

        if (current.is_day === 1) {
          elWidgetWeather.classList.add('daytime');
        } else {
          elWidgetWeather.classList.remove('daytime');
        }

        elTemp.textContent = Math.round(current.temperature_2m);
        elApparent.textContent = Math.round(current.apparent_temperature) + '°';
        elHumidity.textContent = Math.round(current.relative_humidity_2m) + '%';
        elWind.textContent = Math.round(current.wind_speed_10m) + ' km/h';

        if (daily && daily.temperature_2m_min && daily.temperature_2m_max) {
          const minToday = Math.round(daily.temperature_2m_min[0]);
          const maxToday = Math.round(daily.temperature_2m_max[0]);
          elMinMax.textContent = 'Máx ' + maxToday + '° · Mín ' + minToday + '°';
        }

        const currentInfo = getAppleWeatherIcon(current.weather_code, current.is_day === 1, 64);
        elDesc.textContent = currentInfo.text;
        elIcon.innerHTML = currentInfo.svg;

        // Pronóstico de 3 días (Mañana + siguientes 2 días)
        if (daily && daily.time && daily.time.length > 1) {
          let html = '';
          const totalDays = Math.min(3, daily.time.length - 1);
          for (let i = 1; i <= totalDays; i++) {
            const dateStr = daily.time[i];
            const d = new Date(dateStr + 'T12:00:00');
            const isTomorrow = (i === 1);
            const dayLabel = isTomorrow ? 'Mañana' : diasSemana[d.getDay()];
            const dayCode = daily.weather_code[i];
            const dayInfo = getAppleWeatherIcon(dayCode, true, 44);
            const dayMax = Math.round(daily.temperature_2m_max[i]);
            const dayMin = Math.round(daily.temperature_2m_min[i]);

            html += '<div class="forecast-row' + (isTomorrow ? ' tomorrow' : '') + '">' +
              '<div class="forecast-day-col">' + dayLabel + '</div>' +
              '<div class="forecast-icon-col">' + dayInfo.svg + '</div>' +
              '<div class="forecast-cond-col">' + dayInfo.text + '</div>' +
              '<div class="forecast-temps-col">' +
                '<span class="forecast-min">' + dayMin + '°</span>' +
                '<span class="forecast-bar"></span>' +
                '<span class="forecast-max">' + dayMax + '°</span>' +
              '</div>' +
            '</div>';
          }
          elForecast.innerHTML = html;
        }
      })
      .catch(function(err) {
        console.error('Clima error:', err);
        elDesc.textContent = 'Sin conexión';
      });
  }

  fetchWeather();
  setInterval(fetchWeather, 15 * 60 * 1000);

  // ==========================================
  // 4. REPRODUCTOR DE RADIOS + 3 ÚLTIMAS + CATÁLOGO DE 19
  // ==========================================
  const radioAudio = document.getElementById('radio-audio');
  const btnPlayPause = document.getElementById('btn-play-pause');
  const playIcon = document.getElementById('play-icon');
  const pauseIcon = document.getElementById('pause-icon');
  const streamStatus = document.getElementById('stream-status');
  const trackTitle = document.getElementById('track-title');
  const trackArtist = document.getElementById('track-artist');
  const artworkSquircle = document.getElementById('album-art');
  const artworkMonogram = document.getElementById('artwork-monogram');
  const soundWave = document.getElementById('sound-wave');
  const elRecentGrid = document.getElementById('recent-radios-grid');
  const elRemoteRecentGrid = document.getElementById('remote-recents-grid');

  // Cargar las 3 últimas radios elegidas desde localStorage
  let recentIds = ['adn', 'biobio_temuco', 'futuro'];
  try {
    const savedRecents = JSON.parse(localStorage.getItem('smartwall_recent_radios') || 'null');
    if (Array.isArray(savedRecents) && savedRecents.length > 0) {
      const valid = savedRecents.filter(function(id) { return Boolean(STATIONS_MAP[id]); });
      if (valid.length > 0) {
        recentIds = valid.slice(0, 3);
      }
    }
  } catch (e) {}

  // Rellenar hasta 3 si faltan
  ['adn', 'biobio_temuco', 'futuro'].forEach(function(fallbackId) {
    if (recentIds.length < 3 && recentIds.indexOf(fallbackId) === -1) {
      recentIds.push(fallbackId);
    }
  });

  let currentStationId = recentIds[0] || 'adn';
  let currentStation = STATIONS_MAP[currentStationId] || RADIO_CATALOG[0];
  let isPlaying = false;
  let audioUnlocked = false;
  let lastStatusText = 'En pausa · Toca Play';

  // Estado compartido de modo de audio: 'radio' o 'drive'
  let audioMode = 'radio';
  const elMusicDot = document.getElementById('music-widget-dot');
  const elMusicLabel = document.getElementById('music-widget-label');
  const btnPrevTrack = document.getElementById('btn-prev-track');
  const btnNextTrack = document.getElementById('btn-next-track');

  let driveConfig = { folderId: '', apiKey: '' };
  let drivePlaylists = [];
  let driveTracks = [];
  let driveTracksMap = {};
  let activeDrivePlaylistId = 'all';
  let driveQueue = [];
  let driveQueueIndex = 0;
  let currentDriveTrack = null;
  let driveShuffle = localStorage.getItem('smartwall_drive_shuffle') === 'true';
  let driveTriedFallback = false;

  function setAudioModeUI(mode) {
    audioMode = mode === 'drive' ? 'drive' : 'radio';
    if (audioMode === 'drive') {
      if (elMusicLabel) elMusicLabel.textContent = 'Mi Música · Drive';
      if (elMusicDot) {
        elMusicDot.style.background = '#30d158';
        elMusicDot.style.boxShadow = '0 0 9px rgba(48, 209, 88, 0.8)';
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
  }

  function pushRecentRadio(id) {
    if (!STATIONS_MAP[id]) return;
    const next = [id];
    for (let i = 0; i < recentIds.length; i++) {
      if (recentIds[i] !== id && next.length < 3) {
        next.push(recentIds[i]);
      }
    }
    recentIds = next;
    if (!isRemoteMode) {
      localStorage.setItem('smartwall_recent_radios', JSON.stringify(recentIds));
    }
    renderRecentRadios();
  }

  function renderRecentRadios() {
    if (!elRecentGrid) return;
    let html = '';
    for (let i = 0; i < recentIds.length; i++) {
      const st = STATIONS_MAP[recentIds[i]];
      if (!st) continue;
      const activeCls = (audioMode === 'radio' && st.id === currentStationId) ? ' active' : '';
      html += '<button class="recent-radio-tile' + activeCls + '" data-id="' + st.id + '" type="button">' +
        '<div class="mini-top-row">' +
          '<span class="mini-badge" style="background:' + st.color + ';">' + st.mono + '</span>' +
          '<span class="mini-dial">' + st.dial + '</span>' +
        '</div>' +
        '<div class="mini-name">' + st.name + '</div>' +
      '</button>';
    }
    elRecentGrid.innerHTML = html;

    elRecentGrid.querySelectorAll('.recent-radio-tile').forEach(function(tile) {
      tile.addEventListener('click', function() {
        const id = tile.getAttribute('data-id');
        audioUnlocked = true;
        selectStationById(id, true);
        startStream(false);
      });
    });
  }

  function updateArtworkVisual(st) {
    if (!st) return;
    if (artworkMonogram) artworkMonogram.textContent = st.mono;
    if (artworkSquircle) {
      artworkSquircle.style.background = 'linear-gradient(135deg, ' + st.color + ' 0%, #1c1c1e 130%)';
    }
  }

  function selectStationById(stationId, pushToRecents) {
    const st = STATIONS_MAP[stationId];
    if (!st) return false;

    currentStationId = st.id;
    currentStation = st;
    setAudioModeUI('radio');

    trackTitle.textContent = st.name;
    trackArtist.textContent = st.dial + ' · ' + st.sub;
    updateArtworkVisual(st);

    if (pushToRecents !== false) {
      pushRecentRadio(st.id);
    } else {
      renderRecentRadios();
    }
    return true;
  }

  function unlockAudioSilently() {
    if (audioUnlocked || isRemoteMode || isPlaying) return;
    audioUnlocked = true;
    try {
      radioAudio.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      const p = radioAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(function() {
          if (!isPlaying && lastStatusText.indexOf('Toca la pantalla') !== -1) {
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
      e.target.closest('#btn-drive-play-all')
    )) {
      return;
    }
    unlockAudioSilently();
  }, { passive: true });

  function setPlayingState(playing, customStatus) {
    isPlaying = playing;
    if (playing) {
      playIcon.style.display = 'none';
      pauseIcon.style.display = 'inline-block';
      btnPlayPause.classList.add('playing');
      lastStatusText = customStatus || '● EN VIVO';
      streamStatus.textContent = lastStatusText;
      streamStatus.style.color = '#30d158';
      if (soundWave) soundWave.classList.remove('paused');
    } else {
      playIcon.style.display = 'inline-block';
      pauseIcon.style.display = 'none';
      btnPlayPause.classList.remove('playing');
      lastStatusText = customStatus || 'En pausa';
      streamStatus.textContent = lastStatusText;
      streamStatus.style.color = customStatus && customStatus.indexOf('Toca') !== -1 ? '#ffd60a' : 'rgba(235, 235, 245, 0.45)';
      if (soundWave) soundWave.classList.add('paused');
    }
  }

  function startStream(fromRemote) {
    if (!fromRemote) {
      audioUnlocked = true;
    }
    lastStatusText = 'Conectando...';
    streamStatus.textContent = lastStatusText;
    streamStatus.style.color = '#64d2ff';
    publishState();

    radioAudio.src = currentStation.url;
    radioAudio.load();
    const playPromise = radioAudio.play();
    if (playPromise !== undefined) {
      playPromise.then(function() {
        audioUnlocked = true;
        setPlayingState(true, '● EN VIVO');
        publishState();
      }).catch(function(err) {
        console.error('Error radio:', err);
        const msg = String(err || '');
        const isAutoplayBlock = (err && err.name === 'NotAllowedError') ||
          msg.indexOf('not allowed') !== -1 ||
          msg.indexOf('gesture') !== -1;

        if (fromRemote && isAutoplayBlock) {
          setPlayingState(false, 'Toca la pantalla del iPad 1 vez');
        } else {
          setPlayingState(false, 'Error · Reintentar');
        }
        publishState();
      });
    } else {
      setPlayingState(true, '● EN VIVO');
      publishState();
    }
  }

  function stopStream() {
    radioAudio.pause();
    radioAudio.removeAttribute('src');
    radioAudio.load();
    setPlayingState(false, 'En pausa');
    publishState();
  }

  function pauseDriveStream() {
    radioAudio.pause();
    setPlayingState(false, 'En pausa · Mi Música');
    publishState();
  }

  function resumeOrStartAudio(fromRemote) {
    if (audioMode === 'drive') {
      if (!fromRemote) audioUnlocked = true;
      const currentSrc = radioAudio.getAttribute('src') || '';
      if (currentDriveTrack && currentSrc.indexOf('http') === 0) {
        const p = radioAudio.play();
        if (p !== undefined) {
          p.then(function() {
            audioUnlocked = true;
            setPlayingState(true, driveShuffle ? '● DRIVE · ALEATORIO' : '● MI MÚSICA · DRIVE');
            publishState();
          }).catch(function() {
            startDriveTrackStream(currentDriveTrack, fromRemote);
          });
        } else {
          setPlayingState(true, driveShuffle ? '● DRIVE · ALEATORIO' : '● MI MÚSICA · DRIVE');
          publishState();
        }
      } else if (currentDriveTrack) {
        startDriveTrackStream(currentDriveTrack, fromRemote);
      } else if (driveTracks.length > 0) {
        playDrivePlaylist('all', driveShuffle, fromRemote);
      }
      return;
    }
    startStream(fromRemote);
  }

  btnPlayPause.addEventListener('click', function() {
    if (isPlaying) {
      if (audioMode === 'drive') {
        pauseDriveStream();
      } else {
        stopStream();
      }
    } else {
      resumeOrStartAudio(false);
    }
  });

  if (btnPrevTrack) {
    btnPrevTrack.addEventListener('click', function() {
      audioUnlocked = true;
      playPrevDriveTrack(false);
    });
  }

  if (btnNextTrack) {
    btnNextTrack.addEventListener('click', function() {
      audioUnlocked = true;
      playNextDriveTrack(false);
    });
  }

  radioAudio.addEventListener('playing', function() {
    const liveLabel = audioMode === 'drive'
      ? (driveShuffle ? '● DRIVE · ALEATORIO' : '● MI MÚSICA · DRIVE')
      : '● EN VIVO';
    if (!isPlaying || lastStatusText !== liveLabel) {
      setPlayingState(true, liveLabel);
      publishState();
    }
  });

  radioAudio.addEventListener('waiting', function() {
    if (isPlaying) {
      lastStatusText = 'Cargando audio...';
      streamStatus.textContent = lastStatusText;
    }
  });

  radioAudio.addEventListener('ended', function() {
    if (audioMode === 'drive') {
      playNextDriveTrack(true);
    }
  });

  radioAudio.addEventListener('error', function() {
    const currentSrc = radioAudio.getAttribute('src') || '';
    if (currentSrc.indexOf('http') === 0) {
      if (audioMode === 'drive' && currentDriveTrack && !driveTriedFallback) {
        driveTriedFallback = true;
        radioAudio.src = 'https://docs.google.com/uc?export=download&id=' + encodeURIComponent(currentDriveTrack.id);
        radioAudio.load();
        const p = radioAudio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function() {
            setPlayingState(false, 'No disponible · Saltando...');
            publishState();
          });
        }
        return;
      }
      if (audioMode === 'drive' && driveQueue.length > 1) {
        setPlayingState(false, 'Saltando pista no compatible...');
        publishState();
        setTimeout(function() {
          if (audioMode === 'drive') playNextDriveTrack(true);
        }, 1400);
        return;
      }
      setPlayingState(false, 'Stream no disponible');
      publishState();
    }
  });

  // Inicializar estación visual por defecto
  selectStationById(currentStationId, false);

  // ==========================================
  // 5. CATÁLOGO MODAL DE 19 RADIOS CHILENAS
  // ==========================================
  const modalRadios = document.getElementById('modal-radios');
  const elCatalogGrid = document.getElementById('radios-catalog-grid');
  const filterPills = document.querySelectorAll('#radio-filter-bar .filter-pill');
  let activeCategory = 'all';

  function renderRadioCatalog(cat) {
    activeCategory = cat || 'all';
    let html = '';
    RADIO_CATALOG.forEach(function(st) {
      const matchesCat = activeCategory === 'all' ||
        st.cat === activeCategory ||
        (st.cats && st.cats.indexOf(activeCategory) !== -1);
      if (!matchesCat) return;
      const isSelected = st.id === currentStationId ? ' active' : '';
      html += '<button class="catalog-station-card' + isSelected + '" data-id="' + st.id + '" type="button">' +
        '<span class="mini-badge" style="background:' + st.color + ';">' + st.mono + '</span>' +
        '<div class="catalog-meta">' +
          '<div class="catalog-name">' + st.name + '</div>' +
          '<div class="catalog-sub">' + st.dial + ' · ' + st.sub + '</div>' +
        '</div>' +
      '</button>';
    });
    elCatalogGrid.innerHTML = html;

    elCatalogGrid.querySelectorAll('.catalog-station-card').forEach(function(card) {
      card.addEventListener('click', function() {
        const id = card.getAttribute('data-id');
        modalRadios.style.display = 'none';

        if (isRemoteMode) {
          const st = STATIONS_MAP[id];
          if (st) {
            elRemoteTrackTitle.textContent = st.name;
            elRemoteTrackStatus.textContent = 'Cambiando en el iPad...';
            elRemoteTrackStatus.style.color = '#64d2ff';
          }
          sendSyncPayload({ type: 'cmd', action: 'play_station', stationId: id });
        } else {
          audioUnlocked = true;
          selectStationById(id, true);
          startStream(false);
        }
      });
    });
  }

  filterPills.forEach(function(pill) {
    pill.addEventListener('click', function() {
      filterPills.forEach(function(p) { p.classList.remove('active'); });
      pill.classList.add('active');
      renderRadioCatalog(pill.getAttribute('data-cat'));
    });
  });

  document.getElementById('btn-all-radios').addEventListener('click', function() {
    renderRadioCatalog(activeCategory);
    modalRadios.style.display = 'flex';
  });

  document.getElementById('btn-remote-all-radios').addEventListener('click', function() {
    renderRadioCatalog(activeCategory);
    modalRadios.style.display = 'flex';
  });

  // ==========================================
  // 5B. MI MÚSICA · GOOGLE DRIVE (PLAYLISTS & MP3)
  // ==========================================
  const modalDrive = document.getElementById('modal-drive');
  const elDriveSetupBox = document.getElementById('drive-setup-box');
  const elDriveLibraryBox = document.getElementById('drive-library-box');
  const inputDriveFolder = document.getElementById('input-drive-folder');
  const inputDriveApiKey = document.getElementById('input-drive-apikey');
  const btnDriveSave = document.getElementById('btn-drive-save');
  const btnDriveToggleSetup = document.getElementById('btn-drive-toggle-setup');
  const elDriveSetupMsg = document.getElementById('drive-setup-msg');
  const elDrivePlaylistsBar = document.getElementById('drive-playlists-bar');
  const elDriveTracksList = document.getElementById('drive-tracks-list');
  const elDriveCountLabel = document.getElementById('drive-count-label');
  const btnDrivePlayAll = document.getElementById('btn-drive-play-all');
  const btnDriveShuffle = document.getElementById('btn-drive-shuffle');
  const btnDriveRescan = document.getElementById('btn-drive-rescan');

  function extractDriveFolderId(raw) {
    const str = String(raw || '').trim();
    if (!str) return '';
    const mFolder = str.match(/\/folders\/([a-zA-Z0-9_-]{10,})/);
    if (mFolder && mFolder[1]) return mFolder[1];
    const mId = str.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
    if (mId && mId[1]) return mId[1];
    if (/^[a-zA-Z0-9_-]{10,}$/.test(str)) return str;
    return '';
  }

  function isAudioDriveFile(file) {
    if (!file || !file.name) return false;
    const mime = String(file.mimeType || '').toLowerCase();
    const name = String(file.name || '').toLowerCase();
    if (mime === 'application/vnd.google-apps.folder') return false;
    if (mime.indexOf('audio/') === 0) return true;
    return /\.(mp3|m4a|aac|wav)$/i.test(name);
  }

  function cleanTrackTitle(filename) {
    return String(filename || '').replace(/\.(mp3|m4a|aac|wav)$/i, '').trim();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function rebuildDriveTracksMap() {
    driveTracksMap = {};
    for (let i = 0; i < driveTracks.length; i++) {
      driveTracksMap[driveTracks[i].id] = driveTracks[i];
    }
  }

  function loadSavedDriveState() {
    try {
      const cfg = JSON.parse(localStorage.getItem('smartwall_drive_config') || 'null');
      if (cfg && cfg.folderId && cfg.apiKey) {
        driveConfig = { folderId: cfg.folderId, apiKey: cfg.apiKey };
        if (inputDriveFolder) inputDriveFolder.value = cfg.folderId;
        if (inputDriveApiKey) inputDriveApiKey.value = cfg.apiKey;
      }
      const cache = JSON.parse(localStorage.getItem('smartwall_drive_cache') || 'null');
      if (cache && Array.isArray(cache.tracks) && cache.tracks.length > 0) {
        drivePlaylists = Array.isArray(cache.playlists) ? cache.playlists : [{ id: 'all', name: 'Todas' }];
        driveTracks = cache.tracks;
        rebuildDriveTracksMap();
      }
    } catch (e) {}
  }

  loadSavedDriveState();

  function updateShuffleButtonsUI() {
    if (btnDriveShuffle) {
      btnDriveShuffle.textContent = driveShuffle ? '🔀 Aleatorio: ON' : '🔀 Aleatorio: OFF';
      if (driveShuffle) {
        btnDriveShuffle.classList.add('active');
      } else {
        btnDriveShuffle.classList.remove('active');
      }
    }
    const elRemoteShuffle = document.getElementById('remote-btn-shuffle');
    if (elRemoteShuffle) {
      elRemoteShuffle.textContent = driveShuffle ? '🔀 Aleatorio: Activado' : '🔀 Aleatorio: Desactivado';
      if (driveShuffle) {
        elRemoteShuffle.classList.add('active');
      } else {
        elRemoteShuffle.classList.remove('active');
      }
    }
  }

  updateShuffleButtonsUI();

  function fetchDriveChildren(folderId, apiKey) {
    const q = "'" + folderId + "' in parents and trashed = false";
    const url = 'https://www.googleapis.com/drive/v3/files?q=' + encodeURIComponent(q) +
      '&fields=files(id,name,mimeType)&pageSize=1000&orderBy=name&key=' + encodeURIComponent(apiKey);

    return fetch(url).then(function(res) {
      return res.json().then(function(data) {
        if (!res.ok || (data && data.error)) {
          const reason = (data && data.error && data.error.message) ? data.error.message : ('HTTP ' + res.status);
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
        const rootAudios = [];
        const subfolders = [];

        for (let i = 0; i < items.length; i++) {
          const it = items[i];
          if (it.mimeType === 'application/vnd.google-apps.folder') {
            if (subfolders.length < 20) subfolders.push(it);
          } else if (isAudioDriveFile(it)) {
            rootAudios.push(it);
          }
        }

        const subPromises = subfolders.map(function(folder) {
          return fetchDriveChildren(folder.id, apiKey)
            .then(function(subItems) {
              return {
                folder: folder,
                audios: subItems.filter(isAudioDriveFile)
              };
            })
            .catch(function() {
              return { folder: folder, audios: [] };
            });
        });

        return Promise.all(subPromises).then(function(subResults) {
          const playlists = [{ id: 'all', name: 'Todas' }];
          const allTracks = [];

          if (rootAudios.length > 0) {
            const rootPlName = subfolders.length > 0 ? 'Carpeta Principal' : 'Mi Música';
            if (subfolders.length > 0) {
              playlists.push({ id: 'root', name: 'Principal' });
            }
            for (let r = 0; r < rootAudios.length; r++) {
              allTracks.push({
                id: rootAudios[r].id,
                title: cleanTrackTitle(rootAudios[r].name),
                playlistId: subfolders.length > 0 ? 'root' : 'all',
                playlistName: rootPlName
              });
            }
          }

          for (let s = 0; s < subResults.length; s++) {
            const res = subResults[s];
            if (res.audios.length > 0) {
              playlists.push({ id: res.folder.id, name: res.folder.name });
              for (let a = 0; a < res.audios.length; a++) {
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

          localStorage.setItem('smartwall_drive_config', JSON.stringify(driveConfig));
          localStorage.setItem('smartwall_drive_cache', JSON.stringify({
            playlists: drivePlaylists,
            tracks: driveTracks
          }));

          if (activeDrivePlaylistId !== 'all') {
            const stillExists = drivePlaylists.some(function(p) { return p.id === activeDrivePlaylistId; });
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

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function buildDriveQueue(playlistId, startTrackId, useShuffle) {
    const base = getTracksForPlaylist(playlistId);
    if (base.length === 0) {
      driveQueue = [];
      driveQueueIndex = 0;
      return;
    }

    if (useShuffle) {
      if (startTrackId) {
        const first = base.filter(function(t) { return t.id === startTrackId; });
        const rest = shuffleArray(base.filter(function(t) { return t.id !== startTrackId; }));
        driveQueue = first.concat(rest);
        driveQueueIndex = 0;
      } else {
        driveQueue = shuffleArray(base);
        driveQueueIndex = 0;
      }
    } else {
      driveQueue = base;
      let idx = 0;
      if (startTrackId) {
        for (let i = 0; i < driveQueue.length; i++) {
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
    const folderLabel = currentDriveTrack.playlistName || 'Mi Música';
    const pos = driveQueue.length > 0 ? (' · ' + (driveQueueIndex + 1) + ' de ' + driveQueue.length) : '';
    return '📁 ' + folderLabel + pos;
  }

  function startDriveTrackStream(track, fromRemote) {
    if (!track || !driveConfig.apiKey) return;
    if (!fromRemote) {
      audioUnlocked = true;
    }

    currentDriveTrack = track;
    driveTriedFallback = false;
    setAudioModeUI('drive');

    trackTitle.textContent = track.title;
    trackArtist.textContent = getDriveSubtitle();
    if (artworkMonogram) artworkMonogram.textContent = '🎵';
    if (artworkSquircle) {
      artworkSquircle.style.background = 'linear-gradient(135deg, #1db954 0%, #0a84ff 125%)';
    }

    lastStatusText = 'Cargando canción...';
    streamStatus.textContent = lastStatusText;
    streamStatus.style.color = '#64d2ff';
    renderDriveTracksList();
    publishState();

    const streamUrl = 'https://www.googleapis.com/drive/v3/files/' +
      encodeURIComponent(track.id) +
      '?alt=media&key=' + encodeURIComponent(driveConfig.apiKey);

    radioAudio.src = streamUrl;
    radioAudio.load();
    const playPromise = radioAudio.play();
    if (playPromise !== undefined) {
      playPromise.then(function() {
        audioUnlocked = true;
        setPlayingState(true, driveShuffle ? '● DRIVE · ALEATORIO' : '● MI MÚSICA · DRIVE');
        publishState();
      }).catch(function(err) {
        console.error('Error Drive audio:', err);
        const msg = String(err || '');
        const isAutoplayBlock = (err && err.name === 'NotAllowedError') ||
          msg.indexOf('not allowed') !== -1 ||
          msg.indexOf('gesture') !== -1;

        if (fromRemote && isAutoplayBlock) {
          setPlayingState(false, 'Toca la pantalla del iPad 1 vez');
        } else {
          setPlayingState(false, 'Error · Toca Play');
        }
        publishState();
      });
    } else {
      setPlayingState(true, driveShuffle ? '● DRIVE · ALEATORIO' : '● MI MÚSICA · DRIVE');
      publishState();
    }
  }

  function playDriveTrackById(trackId, playlistId, fallbackMeta, fromRemote) {
    const targetPl = playlistId || activeDrivePlaylistId || 'all';
    activeDrivePlaylistId = targetPl;
    let track = driveTracksMap[trackId];

    if (!track && fallbackMeta && fallbackMeta.trackTitle) {
      track = {
        id: trackId,
        title: fallbackMeta.trackTitle,
        playlistId: targetPl,
        playlistName: fallbackMeta.playlistName || 'Google Drive'
      };
      driveTracks.push(track);
      driveTracksMap[trackId] = track;
      // Refrescar catálogo completo en segundo plano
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
    if (radioAudio.currentTime && radioAudio.currentTime > 4) {
      radioAudio.currentTime = 0;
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
      trackArtist.textContent = getDriveSubtitle();
      if (isPlaying && audioMode === 'drive') {
        setPlayingState(true, driveShuffle ? '● DRIVE · ALEATORIO' : '● MI MÚSICA · DRIVE');
      }
    }
    publishState();
  }

  function renderDrivePlaylistsBar() {
    if (!elDrivePlaylistsBar) return;
    let html = '';
    for (let i = 0; i < drivePlaylists.length; i++) {
      const pl = drivePlaylists[i];
      const count = pl.id === 'all' ? driveTracks.length : getTracksForPlaylist(pl.id).length;
      const activeCls = pl.id === activeDrivePlaylistId ? ' active' : '';
      const icon = pl.id === 'all' ? '🎵 ' : '📁 ';
      html += '<button class="filter-pill' + activeCls + '" data-pl="' + escapeHtml(pl.id) + '" type="button">' +
        icon + escapeHtml(pl.name) + ' (' + count + ')' +
      '</button>';
    }
    elDrivePlaylistsBar.innerHTML = html;

    elDrivePlaylistsBar.querySelectorAll('.filter-pill').forEach(function(pill) {
      pill.addEventListener('click', function() {
        activeDrivePlaylistId = pill.getAttribute('data-pl') || 'all';
        renderDrivePlaylistsBar();
        renderDriveTracksList();
      });
    });
  }

  function renderDriveTracksList() {
    if (!elDriveTracksList) return;
    const list = getTracksForPlaylist(activeDrivePlaylistId);
    if (elDriveCountLabel) {
      elDriveCountLabel.textContent = list.length + (list.length === 1 ? ' canción' : ' canciones');
    }

    if (list.length === 0) {
      elDriveTracksList.innerHTML = '<div class="drive-empty-state">No hay archivos .mp3 o .m4a en esta carpeta. Sube canciones a tu Google Drive y toca "Actualizar".</div>';
      return;
    }

    let html = '';
    for (let i = 0; i < list.length; i++) {
      const tr = list[i];
      const isAct = (currentDriveTrack && currentDriveTrack.id === tr.id) ? ' active' : '';
      html += '<button class="drive-track-row' + isAct + '" data-track-id="' + escapeHtml(tr.id) + '" type="button">' +
        '<span class="drive-track-num">' + (isAct ? '▶' : (i + 1)) + '</span>' +
        '<div class="drive-track-meta">' +
          '<div class="drive-track-name">' + escapeHtml(tr.title) + '</div>' +
          '<div class="drive-track-folder">📁 ' + escapeHtml(tr.playlistName) + '</div>' +
        '</div>' +
      '</button>';
    }
    elDriveTracksList.innerHTML = html;

    elDriveTracksList.querySelectorAll('.drive-track-row').forEach(function(row) {
      row.addEventListener('click', function() {
        const tid = row.getAttribute('data-track-id');
        const tr = driveTracksMap[tid];
        modalDrive.style.display = 'none';

        if (isRemoteMode) {
          if (tr) {
            elRemoteTrackTitle.textContent = tr.title;
            elRemoteTrackStatus.textContent = 'Reproduciendo desde Google Drive en el iPad...';
            elRemoteTrackStatus.style.color = '#64d2ff';
          }
          sendSyncPayload({
            type: 'cmd',
            action: 'play_drive_track',
            trackId: tid,
            playlistId: activeDrivePlaylistId,
            trackTitle: tr ? tr.title : '',
            playlistName: tr ? tr.playlistName : ''
          });
        } else {
          playDriveTrackById(tid, activeDrivePlaylistId, null, false);
        }
      });
    });
  }

  function renderDriveModalUI(forceShowSetup) {
    const hasConfig = Boolean(driveConfig.folderId && driveConfig.apiKey);
    if (!hasConfig || forceShowSetup) {
      elDriveSetupBox.style.display = 'block';
    } else {
      elDriveSetupBox.style.display = 'none';
    }

    if (hasConfig) {
      elDriveLibraryBox.style.display = 'flex';
      renderDrivePlaylistsBar();
      renderDriveTracksList();
    } else {
      elDriveLibraryBox.style.display = 'none';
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
    const hasConfig = Boolean(driveConfig.folderId && driveConfig.apiKey);
    renderDriveModalUI(!hasConfig);
    modalDrive.style.display = 'flex';

    if (hasConfig && driveTracks.length === 0) {
      scanGoogleDriveLibrary(driveConfig.folderId, driveConfig.apiKey);
    }
  }

  const btnDriveMusic = document.getElementById('btn-drive-music');
  if (btnDriveMusic) {
    btnDriveMusic.addEventListener('click', openDriveModal);
  }

  const btnRemoteDrive = document.getElementById('btn-remote-drive');
  if (btnRemoteDrive) {
    btnRemoteDrive.addEventListener('click', openDriveModal);
  }

  if (btnDriveToggleSetup) {
    btnDriveToggleSetup.addEventListener('click', function() {
      const isHidden = elDriveSetupBox.style.display === 'none';
      elDriveSetupBox.style.display = isHidden ? 'block' : 'none';
    });
  }

  if (btnDriveSave) {
    btnDriveSave.addEventListener('click', function() {
      const folderId = extractDriveFolderId(inputDriveFolder.value);
      const apiKey = String(inputDriveApiKey.value || '').trim();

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
        if (!err && isRemoteMode) {
          sendSyncPayload({
            type: 'cmd',
            action: 'set_drive_config',
            folderId: folderId,
            apiKey: apiKey
          });
        } else if (!err && !isRemoteMode) {
          publishState();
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
        if (isRemoteMode) {
          sendSyncPayload({ type: 'cmd', action: 'rescan_drive' });
        }
      }
    });
  }

  if (btnDrivePlayAll) {
    btnDrivePlayAll.addEventListener('click', function() {
      if (getTracksForPlaylist(activeDrivePlaylistId).length === 0) return;
      modalDrive.style.display = 'none';
      if (isRemoteMode) {
        elRemoteTrackStatus.textContent = 'Iniciando playlist en el iPad...';
        elRemoteTrackStatus.style.color = '#64d2ff';
        sendSyncPayload({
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
      if (isRemoteMode) {
        driveShuffle = !driveShuffle;
        updateShuffleButtonsUI();
        sendSyncPayload({ type: 'cmd', action: 'drive_toggle_shuffle' });
      } else {
        toggleDriveShuffleState();
      }
    });
  }

  // ==========================================
  // 6. HOGAR INTELIGENTE (APPLE HOME)
  // ==========================================
  const deviceTiles = document.querySelectorAll('#dashboard-view .home-tile');
  const elCount = document.getElementById('active-devices-count');

  function getDevicesStateMap() {
    const map = {};
    deviceTiles.forEach(function(tile) {
      const id = tile.getAttribute('data-device');
      map[id] = tile.classList.contains('on');
    });
    return map;
  }

  function updateDeviceCount() {
    const active = document.querySelectorAll('#dashboard-view .home-tile.on').length;
    elCount.textContent = active + (active === 1 ? ' encendido' : ' encendidos');
  }

  function setDeviceState(deviceId, isOn) {
    deviceTiles.forEach(function(tile) {
      if (tile.getAttribute('data-device') === deviceId) {
        if (isOn) {
          tile.classList.add('on');
        } else {
          tile.classList.remove('on');
        }
        const stateEl = tile.querySelector('.home-tile-state');
        if (stateEl) {
          stateEl.textContent = isOn ? 'Encendida' : 'Apagada';
        }
        localStorage.setItem('device_' + deviceId, isOn ? 'true' : 'false');
      }
    });
    updateDeviceCount();
  }

  deviceTiles.forEach(function(tile) {
    const id = tile.getAttribute('data-device');
    const isSavedOn = localStorage.getItem('device_' + id) === 'true';
    if (isSavedOn) {
      setDeviceState(id, true);
    }

    tile.addEventListener('click', function() {
      const nextOn = !tile.classList.contains('on');
      setDeviceState(id, nextOn);
      publishState();
    });
  });

  updateDeviceCount();

  // ==========================================
  // 7. SMART CONNECT (CONTROL REMOTO EN RED)
  // ==========================================
  let syncEventSource = null;

  function getTopicName() {
    return 'smartwall-temuco-v1-' + activeRoomId;
  }

  function setSyncDotColor(color, glow) {
    const dot = isRemoteMode
      ? document.getElementById('remote-sync-dot')
      : document.getElementById('sync-dot');
    if (dot) {
      dot.style.backgroundColor = color;
      dot.style.boxShadow = '0 0 8px ' + glow;
    }
  }

  function sendSyncPayload(payload) {
    payload.sender = myClientId;
    payload.ts = Date.now();
    return fetch('https://ntfy.sh/' + encodeURIComponent(getTopicName()), {
      method: 'POST',
      body: JSON.stringify(payload)
    }).catch(function(err) {
      console.error('Sync POST error:', err);
    });
  }

  function publishState() {
    if (isRemoteMode) return;
    const isDrive = audioMode === 'drive' && Boolean(currentDriveTrack);
    sendSyncPayload({
      type: 'state',
      audioMode: audioMode,
      stationId: currentStationId,
      stationName: isDrive ? currentDriveTrack.title : currentStation.name,
      stationSub: isDrive ? getDriveSubtitle() : (currentStation.dial + ' · ' + currentStation.sub),
      driveTrackId: currentDriveTrack ? currentDriveTrack.id : '',
      drivePlaylistId: activeDrivePlaylistId,
      driveShuffle: driveShuffle,
      hasDriveConfig: Boolean(driveConfig.folderId && driveConfig.apiKey),
      recentIds: recentIds,
      isPlaying: isPlaying,
      status: lastStatusText,
      devices: getDevicesStateMap()
    });
  }

  function handleIncomingCommand(msg) {
    if (!msg || !msg.action) return;

    if (msg.action === 'get_state') {
      publishState();
    } else if (msg.action === 'get_drive_config') {
      if (driveConfig.folderId && driveConfig.apiKey) {
        sendSyncPayload({
          type: 'drive_config',
          folderId: driveConfig.folderId,
          apiKey: driveConfig.apiKey
        });
      }
    } else if (msg.action === 'set_drive_config' && msg.folderId && msg.apiKey) {
      scanGoogleDriveLibrary(msg.folderId, msg.apiKey, function() {
        publishState();
      });
    } else if (msg.action === 'rescan_drive') {
      if (driveConfig.folderId && driveConfig.apiKey) {
        scanGoogleDriveLibrary(driveConfig.folderId, driveConfig.apiKey);
      }
    } else if (msg.action === 'play_drive_track' && msg.trackId) {
      playDriveTrackById(msg.trackId, msg.playlistId || 'all', {
        trackTitle: msg.trackTitle,
        playlistName: msg.playlistName
      }, true);
    } else if (msg.action === 'play_drive_playlist') {
      playDrivePlaylist(msg.playlistId || 'all', typeof msg.shuffle === 'boolean' ? msg.shuffle : driveShuffle, true);
    } else if (msg.action === 'drive_next') {
      playNextDriveTrack(true);
    } else if (msg.action === 'drive_prev') {
      playPrevDriveTrack(true);
    } else if (msg.action === 'drive_toggle_shuffle') {
      toggleDriveShuffleState();
    } else if (msg.action === 'play_station' && msg.stationId) {
      if (selectStationById(msg.stationId, true)) {
        startStream(true);
      }
    } else if (msg.action === 'toggle_play') {
      if (isPlaying) {
        if (audioMode === 'drive') {
          pauseDriveStream();
        } else {
          stopStream();
        }
      } else {
        resumeOrStartAudio(true);
      }
    } else if (msg.action === 'play') {
      resumeOrStartAudio(true);
    } else if (msg.action === 'pause') {
      if (audioMode === 'drive') {
        pauseDriveStream();
      } else {
        stopStream();
      }
    } else if (msg.action === 'toggle_device' && msg.deviceId) {
      const currentMap = getDevicesStateMap();
      setDeviceState(msg.deviceId, !currentMap[msg.deviceId]);
      publishState();
    } else if (msg.action === 'reload') {
      window.location.reload(true);
    }
  }

  const elDashboardView = document.getElementById('dashboard-view');
  const elRemoteView = document.getElementById('remote-view');
  const elRemoteRoomLabel = document.getElementById('remote-room-label');
  const elRemoteTrackTitle = document.getElementById('remote-track-title');
  const elRemoteTrackStatus = document.getElementById('remote-track-status');
  const elRemotePlayBtn = document.getElementById('remote-btn-play');
  const elRemotePlayLabel = document.getElementById('remote-play-label');
  const remoteDeviceTiles = document.querySelectorAll('.remote-device');

  function renderRemoteRecents(idsList, activeId) {
    if (!elRemoteRecentGrid) return;
    const list = Array.isArray(idsList) && idsList.length > 0 ? idsList : recentIds;
    let html = '';
    for (let i = 0; i < list.length; i++) {
      const st = STATIONS_MAP[list[i]];
      if (!st) continue;
      const activeCls = st.id === activeId ? ' active' : '';
      html += '<button class="recent-radio-tile' + activeCls + '" data-id="' + st.id + '" type="button">' +
        '<span class="mini-badge" style="background:' + st.color + ';">' + st.mono + '</span>' +
        '<div class="mini-meta">' +
          '<div class="mini-name">' + st.name + '</div>' +
          '<div class="mini-dial">' + st.dial + ' · ' + st.sub + '</div>' +
        '</div>' +
      '</button>';
    }
    elRemoteRecentGrid.innerHTML = html;

    elRemoteRecentGrid.querySelectorAll('.recent-radio-tile').forEach(function(tile) {
      tile.addEventListener('click', function() {
        const sid = tile.getAttribute('data-id');
        const st = STATIONS_MAP[sid];
        if (st) {
          elRemoteTrackTitle.textContent = st.name;
          elRemoteTrackStatus.textContent = 'Enviando orden al iPad...';
          elRemoteTrackStatus.style.color = '#64d2ff';
        }
        sendSyncPayload({ type: 'cmd', action: 'play_station', stationId: sid });
      });
    });
  }

  const elRemotePrevBtn = document.getElementById('remote-btn-prev');
  const elRemoteNextBtn = document.getElementById('remote-btn-next');
  const elRemoteShuffleBtn = document.getElementById('remote-btn-shuffle');

  function applyStateToRemoteUI(state) {
    if (!state) return;
    const isDrive = state.audioMode === 'drive';

    if (elRemotePrevBtn) elRemotePrevBtn.style.display = isDrive ? 'inline-block' : 'none';
    if (elRemoteNextBtn) elRemoteNextBtn.style.display = isDrive ? 'inline-block' : 'none';
    if (elRemoteShuffleBtn) elRemoteShuffleBtn.style.display = isDrive ? 'block' : 'none';

    if (typeof state.driveShuffle === 'boolean') {
      driveShuffle = state.driveShuffle;
      updateShuffleButtonsUI();
    }
    if (state.driveTrackId && driveTracksMap[state.driveTrackId]) {
      currentDriveTrack = driveTracksMap[state.driveTrackId];
    }
    if (state.hasDriveConfig && (!driveConfig.folderId || !driveConfig.apiKey)) {
      sendSyncPayload({ type: 'cmd', action: 'get_drive_config' });
    }

    if (state.stationId && STATIONS_MAP[state.stationId]) {
      currentStationId = state.stationId;
    }
    if (Array.isArray(state.recentIds) && state.recentIds.length > 0) {
      recentIds = state.recentIds;
    }
    if (state.stationName) {
      elRemoteTrackTitle.textContent = state.stationName;
    }
    if (state.status) {
      elRemoteTrackStatus.textContent = state.status + (state.stationSub ? ' · ' + state.stationSub : '');
      elRemoteTrackStatus.style.color = state.isPlaying ? '#30d158' : '#ffd60a';
    }
    if (state.isPlaying) {
      elRemotePlayBtn.classList.add('playing');
      elRemotePlayLabel.textContent = 'Pausar en iPad';
    } else {
      elRemotePlayBtn.classList.remove('playing');
      elRemotePlayLabel.textContent = 'Reproducir en iPad';
    }

    renderRemoteRecents(recentIds, isDrive ? '' : currentStationId);

    if (state.devices) {
      remoteDeviceTiles.forEach(function(tile) {
        const devId = tile.getAttribute('data-device');
        const isOn = Boolean(state.devices[devId]);
        if (isOn) {
          tile.classList.add('on');
        } else {
          tile.classList.remove('on');
        }
        const stEl = tile.querySelector('.home-tile-state');
        if (stEl) {
          stEl.textContent = isOn ? 'Encendida' : 'Apagada';
        }
      });
    }
  }

  function connectSync() {
    if (syncEventSource) {
      try { syncEventSource.close(); } catch (e) {}
      syncEventSource = null;
    }

    if (typeof EventSource === 'undefined') return;

    const sseUrl = 'https://ntfy.sh/' + encodeURIComponent(getTopicName()) + '/sse';
    syncEventSource = new EventSource(sseUrl);

    syncEventSource.onopen = function() {
      setSyncDotColor('#30d158', 'rgba(48, 209, 88, 0.7)');
      if (isRemoteMode) {
        sendSyncPayload({ type: 'cmd', action: 'get_state' });
      }
    };

    syncEventSource.onerror = function() {
      setSyncDotColor('#ff9f0a', 'rgba(255, 159, 10, 0.7)');
    };

    syncEventSource.onmessage = function(event) {
      try {
        const wrapper = JSON.parse(event.data);
        if (!wrapper || !wrapper.message) return;
        const msg = JSON.parse(wrapper.message);
        if (!msg || msg.sender === myClientId) return;

        if (!isRemoteMode && msg.type === 'cmd') {
          handleIncomingCommand(msg);
        } else if (isRemoteMode && msg.type === 'state') {
          applyStateToRemoteUI(msg);
        } else if (isRemoteMode && msg.type === 'drive_config' && msg.folderId && msg.apiKey) {
          if (driveConfig.folderId !== msg.folderId || driveConfig.apiKey !== msg.apiKey || driveTracks.length === 0) {
            if (inputDriveFolder) inputDriveFolder.value = msg.folderId;
            if (inputDriveApiKey) inputDriveApiKey.value = msg.apiKey;
            scanGoogleDriveLibrary(msg.folderId, msg.apiKey);
          }
        }
      } catch (e) {}
    };
  }

  setInterval(function() {
    if (!syncEventSource || syncEventSource.readyState === 2) {
      connectSync();
    }
  }, 20000);

  function enterRemoteMode(roomCode) {
    isRemoteMode = true;
    activeRoomId = sanitizeRoomCode(roomCode) || hostRoomId;
    localStorage.setItem('smartwall_remote_room', activeRoomId);

    document.body.classList.add('is-remote');
    elDashboardView.style.display = 'none';
    elRemoteView.style.display = 'flex';
    elRemoteRoomLabel.textContent = activeRoomId.toUpperCase();
    elRemoteTrackTitle.textContent = 'Conectando...';
    elRemoteTrackStatus.textContent = 'Buscando estado del iPad';
    renderRemoteRecents(recentIds, currentStationId);

    connectSync();
  }

  function exitRemoteMode() {
    isRemoteMode = false;
    activeRoomId = hostRoomId;
    document.body.classList.remove('is-remote');
    elRemoteView.style.display = 'none';
    elDashboardView.style.display = 'flex';
    updateClock();
    fetchWeather();
    connectSync();
  }

  elRemotePlayBtn.addEventListener('click', function() {
    elRemoteTrackStatus.textContent = 'Enviando orden al iPad...';
    sendSyncPayload({ type: 'cmd', action: 'toggle_play' });
  });

  if (elRemotePrevBtn) {
    elRemotePrevBtn.addEventListener('click', function() {
      elRemoteTrackStatus.textContent = 'Canción anterior...';
      sendSyncPayload({ type: 'cmd', action: 'drive_prev' });
    });
  }

  if (elRemoteNextBtn) {
    elRemoteNextBtn.addEventListener('click', function() {
      elRemoteTrackStatus.textContent = 'Siguiente canción...';
      sendSyncPayload({ type: 'cmd', action: 'drive_next' });
    });
  }

  if (elRemoteShuffleBtn) {
    elRemoteShuffleBtn.addEventListener('click', function() {
      elRemoteTrackStatus.textContent = 'Cambiando modo aleatorio...';
      sendSyncPayload({ type: 'cmd', action: 'drive_toggle_shuffle' });
    });
  }

  remoteDeviceTiles.forEach(function(tile) {
    tile.addEventListener('click', function() {
      const devId = tile.getAttribute('data-device');
      sendSyncPayload({ type: 'cmd', action: 'toggle_device', deviceId: devId });
    });
  });

  document.getElementById('btn-remote-refresh').addEventListener('click', function() {
    elRemoteTrackStatus.textContent = 'Solicitando estado...';
    sendSyncPayload({ type: 'cmd', action: 'get_state' });
  });

  document.getElementById('btn-remote-reload-ipad').addEventListener('click', function() {
    elRemoteTrackStatus.textContent = 'Reiniciando pantalla del iPad...';
    sendSyncPayload({ type: 'cmd', action: 'reload' });
  });

  document.getElementById('btn-exit-remote').addEventListener('click', function() {
    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
    exitRemoteMode();
  });

  // ==========================================
  // 8. MODALES (BLUETOOTH & CONTROL REMOTO)
  // ==========================================
  const modalBluetooth = document.getElementById('modal-bluetooth');
  const modalConnect = document.getElementById('modal-connect');
  const btnBluetooth = document.getElementById('btn-bluetooth');
  const btnConnect = document.getElementById('btn-connect');
  const elConnectRoomCode = document.getElementById('connect-room-code');
  const elConnectUrlText = document.getElementById('connect-url-text');
  const elConnectQrImg = document.getElementById('connect-qr-img');

  function updateConnectModalInfo() {
    const baseUrl = window.location.origin + window.location.pathname;
    const remoteUrl = baseUrl + '?control=' + encodeURIComponent(hostRoomId);
    elConnectRoomCode.textContent = hostRoomId.toUpperCase();
    elConnectUrlText.textContent = remoteUrl;
    elConnectQrImg.src = 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=' + encodeURIComponent(remoteUrl);
  }

  if (btnBluetooth) {
    btnBluetooth.addEventListener('click', function() {
      modalBluetooth.style.display = 'flex';
    });
  }

  if (btnConnect) {
    btnConnect.addEventListener('click', function() {
      updateConnectModalInfo();
      modalConnect.style.display = 'flex';
    });
  }

  document.getElementById('btn-new-room-code').addEventListener('click', function() {
    hostRoomId = generateRoomCode();
    localStorage.setItem('smartwall_room_id', hostRoomId);
    activeRoomId = hostRoomId;
    updateConnectModalInfo();
    connectSync();
  });

  document.getElementById('btn-switch-to-remote').addEventListener('click', function() {
    const savedRemote = localStorage.getItem('smartwall_remote_room') || hostRoomId;
    const entered = window.prompt('Ingresa el código de sala que aparece en el iPad de la pared:', savedRemote);
    if (entered) {
      modalConnect.style.display = 'none';
      enterRemoteMode(entered);
    }
  });

  document.querySelectorAll('.modal-close').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const targetId = btn.getAttribute('data-close');
      const modal = document.getElementById(targetId);
      if (modal) modal.style.display = 'none';
    });
  });

  [modalRadios, modalBluetooth, modalConnect, modalDrive].forEach(function(modal) {
    if (!modal) return;
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  });

  // ==========================================
  // 9. BOTÓN RECARGAR & PANTALLA COMPLETA
  // ==========================================
  const btnReload = document.getElementById('btn-reload');
  if (btnReload) {
    btnReload.addEventListener('click', function() {
      window.location.reload(true);
    });
  }

  const btnFullscreen = document.getElementById('btn-fullscreen');
  if (btnFullscreen) {
    btnFullscreen.addEventListener('click', function() {
      if (!document.fullscreenElement) {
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

  if (isRemoteMode) {
    enterRemoteMode(activeRoomId);
  } else {
    connectSync();
  }

})();
