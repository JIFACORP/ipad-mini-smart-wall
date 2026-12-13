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
      '&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=2&timezone=America%2FSantiago';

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

        // Pronóstico solo para Mañana (Hoy + Mañana)
        if (daily && daily.time && daily.time.length > 1) {
          const dayCode = daily.weather_code[1];
          const dayInfo = getAppleWeatherIcon(dayCode, true, 48);
          const dayMax = Math.round(daily.temperature_2m_max[1]);
          const dayMin = Math.round(daily.temperature_2m_min[1]);

          elForecast.innerHTML = '<div class="forecast-row tomorrow">' +
            '<div class="forecast-day-col">Mañana</div>' +
            '<div class="forecast-icon-col">' + dayInfo.svg + '</div>' +
            '<div class="forecast-cond-col">' + dayInfo.text + '</div>' +
            '<div class="forecast-temps-col">' +
              '<span class="forecast-min">' + dayMin + '°</span>' +
              '<span class="forecast-bar"></span>' +
              '<span class="forecast-max">' + dayMax + '°</span>' +
            '</div>' +
          '</div>';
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
  const artworkCoverImg = document.getElementById('artwork-cover-img');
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

  // Estado compartido de modo de audio: 'radio', 'drive' o 'jellyfin'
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

  // Estado de música Jellyfin
  let jfAuth = null;
  let hasRequestedJfAuth = false;
  let jfAudioQueue = [];
  let jfQueueIndex = 0;
  let currentJfTrack = null;
  let jfShuffle = localStorage.getItem('smartwall_jf_shuffle') === 'true';
  let jfTriedFallback = false;
  let jfConsecutiveErrors = 0;
  let jfCurrentContext = { type: 'songs', id: '', name: 'Jellyfin' };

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

  function updateJellyfinTileStatusUI() {
    const elTile = document.getElementById('btn-jellyfin-tile');
    const elStatus = document.getElementById('jellyfin-tile-status');
    const elRemoteStatus = document.getElementById('remote-jf-tile-status');
    const hasAuth = Boolean(jfAuth && jfAuth.token && jfAuth.serverUrl);
    if (elTile) {
      if (audioMode === 'jellyfin' && isPlaying) {
        elTile.classList.add('is-playing');
      } else {
        elTile.classList.remove('is-playing');
      }
    }
    let label = 'Conectar';
    if (audioMode === 'jellyfin' && isPlaying && currentJfTrack) {
      label = '♪ ' + currentJfTrack.name;
    } else if (hasAuth) {
      label = 'Música y Cine';
    }
    if (elStatus) elStatus.textContent = label;
    if (elRemoteStatus) elRemoteStatus.textContent = hasAuth ? 'Abrir' : 'Conectar';
  }

  function setAudioModeUI(mode) {
    if (mode === 'drive') {
      audioMode = 'drive';
    } else if (mode === 'jellyfin') {
      audioMode = 'jellyfin';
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
    updateJellyfinTileStatusUI();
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
        '<span class="mini-dot" style="background:' + st.color + ';"></span>' +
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
    setArtworkCover(null);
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
      e.target.closest('#btn-drive-play-all') ||
      e.target.closest('.jf-track-row') ||
      e.target.closest('#btn-jf-play-all')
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
    updateJellyfinTileStatusUI();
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

  function pauseJfAudioStream() {
    radioAudio.pause();
    setPlayingState(false, 'En pausa · Jellyfin');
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

    if (audioMode === 'jellyfin') {
      if (!fromRemote) audioUnlocked = true;
      const currentSrc = radioAudio.getAttribute('src') || '';
      if (currentJfTrack && currentSrc.indexOf('http') === 0) {
        const p = radioAudio.play();
        if (p !== undefined) {
          p.then(function() {
            audioUnlocked = true;
            setPlayingState(true, jfShuffle ? '● JELLYFIN · ALEATORIO' : '● JELLYFIN · MÚSICA');
            publishState();
          }).catch(function() {
            startJfTrackStream(currentJfTrack, fromRemote);
          });
        } else {
          setPlayingState(true, jfShuffle ? '● JELLYFIN · ALEATORIO' : '● JELLYFIN · MÚSICA');
          publishState();
        }
      } else if (currentJfTrack) {
        startJfTrackStream(currentJfTrack, fromRemote);
      }
      return;
    }

    startStream(fromRemote);
  }

  btnPlayPause.addEventListener('click', function() {
    if (isPlaying) {
      if (audioMode === 'drive') {
        pauseDriveStream();
      } else if (audioMode === 'jellyfin') {
        pauseJfAudioStream();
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
      if (audioMode === 'jellyfin') {
        playPrevJfTrack(false);
      } else {
        playPrevDriveTrack(false);
      }
    });
  }

  if (btnNextTrack) {
    btnNextTrack.addEventListener('click', function() {
      audioUnlocked = true;
      if (audioMode === 'jellyfin') {
        playNextJfTrack(false);
      } else {
        playNextDriveTrack(false);
      }
    });
  }

  radioAudio.addEventListener('playing', function() {
    let liveLabel = '● EN VIVO';
    if (audioMode === 'drive') {
      liveLabel = driveShuffle ? '● DRIVE · ALEATORIO' : '● MI MÚSICA · DRIVE';
    } else if (audioMode === 'jellyfin') {
      jfConsecutiveErrors = 0;
      liveLabel = jfShuffle ? '● JELLYFIN · ALEATORIO' : '● JELLYFIN · MÚSICA';
    }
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
    } else if (audioMode === 'jellyfin') {
      playNextJfTrack(true);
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
      if (audioMode === 'jellyfin' && currentJfTrack && !jfTriedFallback) {
        jfTriedFallback = true;
        radioAudio.src = buildJfAudioFallbackUrl(currentJfTrack.id);
        radioAudio.load();
        const pJf = radioAudio.play();
        if (pJf && typeof pJf.catch === 'function') {
          pJf.catch(function() {
            setPlayingState(false, 'No disponible · Reintentando...');
            publishState();
          });
        }
        return;
      }
      if (audioMode === 'jellyfin' && jfAudioQueue.length > 1 && jfConsecutiveErrors < 3) {
        jfConsecutiveErrors++;
        setPlayingState(false, 'Saltando pista no disponible...');
        publishState();
        setTimeout(function() {
          if (audioMode === 'jellyfin') playNextJfTrack(true);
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

    setArtworkCover(null);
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
  // 5C. JELLYFIN HUB (MÚSICA + PELÍCULAS/SERIES)
  // ==========================================
  const modalJellyfin = document.getElementById('modal-jellyfin');
  const jfHeaderSub = document.getElementById('jf-header-sub');
  const jfOpenWebLink = document.getElementById('jf-open-web-link');
  const btnJfSettings = document.getElementById('btn-jf-settings');
  const jfAuthPanel = document.getElementById('jf-auth-panel');
  const inputJfUrl = document.getElementById('input-jf-url');
  const inputJfUser = document.getElementById('input-jf-user');
  const inputJfPass = document.getElementById('input-jf-pass');
  const btnJfLogin = document.getElementById('btn-jf-login');
  const btnJfRefresh = document.getElementById('btn-jf-refresh');
  const btnJfLogout = document.getElementById('btn-jf-logout');
  const jfAuthStatus = document.getElementById('jf-auth-status');
  const jfBrowserPanel = document.getElementById('jf-browser-panel');
  const jfTabs = document.getElementById('jf-tabs');
  const jfMusicSubtabs = document.getElementById('jf-music-subtabs');
  const jfToolbar = document.getElementById('jf-toolbar');
  const btnJfBack = document.getElementById('btn-jf-back');
  const jfBreadcrumb = document.getElementById('jf-breadcrumb');
  const inputJfSearch = document.getElementById('input-jf-search');
  const btnJfPlayAll = document.getElementById('btn-jf-play-all');
  const btnJfShuffleAll = document.getElementById('btn-jf-shuffle-all');
  const jfContentScroll = document.getElementById('jf-content-scroll');
  const jfContent = document.getElementById('jf-content');
  const btnJfLoadMore = document.getElementById('btn-jf-load-more');

  // Reproductor de video fullscreen
  const modalJfVideo = document.getElementById('modal-jf-video');
  const btnJfVideoClose = document.getElementById('btn-jf-video-close');
  const btnJfVideoTheater = document.getElementById('btn-jf-video-theater');
  const jfVideoFloatingBar = document.getElementById('jf-video-floating-bar');
  const btnJfVideoExitTheater = document.getElementById('btn-jf-video-exit-theater');
  const btnJfVideoFloatClose = document.getElementById('btn-jf-video-float-close');
  const jfVideoTitle = document.getElementById('jf-video-title');
  const jfVideoQuality = document.getElementById('jf-video-quality');
  const jfVideoSubs = document.getElementById('jf-video-subs');
  const jfVideoOpenWeb = document.getElementById('jf-video-open-web');
  const jfVideoResumeBar = document.getElementById('jf-video-resume-bar');
  const jfVideoResumeText = document.getElementById('jf-video-resume-text');
  const btnJfVideoResume = document.getElementById('btn-jf-video-resume');
  const btnJfVideoDismissResume = document.getElementById('btn-jf-video-dismiss-resume');
  const jfVideoStatus = document.getElementById('jf-video-status');
  const jfVideoEl = document.getElementById('jf-video-el');

  let jfDeviceId = localStorage.getItem('smartwall_jellyfin_device_id');
  if (!jfDeviceId) {
    jfDeviceId = 'smartwall-' + Math.random().toString(36).substring(2, 10) + '-' + Date.now().toString(36);
    localStorage.setItem('smartwall_jellyfin_device_id', jfDeviceId);
  }

  let activeJfTab = 'movies';
  let activeJfMusicSub = 'albums';
  let jfNavStack = [];
  let jfLoadedItems = [];
  let jfTotalCount = 0;
  let jfSearchTimer = null;
  let jfActiveQuery = '';
  let jfCurrentViewTracks = [];
  let jfCurrentVideoState = null;
  let pendingVideoSeekSec = 0;
  let jfWantAutoPlay = false;

  function normalizeJfUrl(raw) {
    let s = String(raw || '').trim().replace(/\/+$/, '');
    if (!s) return 'https://jellyfin.jifacorp.cl';
    if (s.indexOf('http://') !== 0 && s.indexOf('https://') !== 0) {
      s = 'https://' + s;
    }
    return s;
  }

  function loadSavedJfAuth() {
    try {
      const saved = JSON.parse(localStorage.getItem('smartwall_jellyfin_auth') || 'null');
      if (saved && saved.serverUrl && saved.userId) {
        jfAuth = saved;
      }
    } catch (e) {}
  }

  loadSavedJfAuth();
  updateJellyfinTileStatusUI();

  function saveJfAuth(authObj) {
    jfAuth = authObj;
    if (authObj) {
      localStorage.setItem('smartwall_jellyfin_auth', JSON.stringify(authObj));
    } else {
      localStorage.removeItem('smartwall_jellyfin_auth');
    }
    updateJellyfinTileStatusUI();
    updateJfAuthUI();
  }

  function getJfHeaders(token) {
    let authHeader = 'MediaBrowser Client="SmartWall", Device="iPad Mini 2", DeviceId="' +
      jfDeviceId + '", Version="1.0.0"';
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
    const totalSec = Math.floor(ticks / 10000000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) {
      return hrs + ':' + pad2(mins) + ':' + pad2(secs);
    }
    return mins + ':' + pad2(secs);
  }

  function formatRuntimeMinutes(ticks) {
    if (!ticks || ticks <= 0) return '';
    const totalMin = Math.round(ticks / 600000000);
    if (totalMin <= 0) return '';
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    if (h > 0) return h + 'h ' + m + 'm';
    return m + ' min';
  }

  function getJfImageUrl(item, maxW) {
    if (!jfAuth || !jfAuth.serverUrl || !item) return '';
    const w = maxW || 320;
    if (item.ImageTags && item.ImageTags.Primary) {
      return jfAuth.serverUrl + '/Items/' + encodeURIComponent(item.Id) +
        '/Images/Primary?maxWidth=' + w + '&quality=80&tag=' + encodeURIComponent(item.ImageTags.Primary);
    }
    if (item.SeriesId && item.SeriesPrimaryImageTag) {
      return jfAuth.serverUrl + '/Items/' + encodeURIComponent(item.SeriesId) +
        '/Images/Primary?maxWidth=' + w + '&quality=80&tag=' + encodeURIComponent(item.SeriesPrimaryImageTag);
    }
    if (item.AlbumId && item.AlbumPrimaryImageTag) {
      return jfAuth.serverUrl + '/Items/' + encodeURIComponent(item.AlbumId) +
        '/Images/Primary?maxWidth=' + w + '&quality=80&tag=' + encodeURIComponent(item.AlbumPrimaryImageTag);
    }
    return '';
  }

  function updateJfShuffleUI() {
    if (btnJfShuffleAll) {
      btnJfShuffleAll.textContent = jfShuffle ? '🔀 Aleatorio: ON' : '🔀 Aleatorio: OFF';
      if (jfShuffle) {
        btnJfShuffleAll.classList.add('active');
      } else {
        btnJfShuffleAll.classList.remove('active');
      }
    }
    updateRemoteTransportButtons();
  }

  function updateJfAuthUI() {
    const hasAuth = Boolean(jfAuth && jfAuth.token && jfAuth.serverUrl);
    const baseUrl = (jfAuth && jfAuth.serverUrl) ? jfAuth.serverUrl : 'https://jellyfin.jifacorp.cl';
    if (inputJfUrl && !inputJfUrl.value) inputJfUrl.value = baseUrl;
    if (inputJfUser && jfAuth && jfAuth.username && !inputJfUser.value) {
      inputJfUser.value = jfAuth.username;
    }
    if (jfOpenWebLink) jfOpenWebLink.href = baseUrl;
    if (jfHeaderSub) {
      jfHeaderSub.textContent = hasAuth
        ? ((jfAuth.serverName || 'Jellyfin') + ' · ' + (jfAuth.username || ''))
        : baseUrl.replace(/^https?:\/\//, '');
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
    const opts = options || {};
    const method = opts.method || 'GET';
    const headers = getJfHeaders(jfAuth.token);
    const fetchOpts = {
      method: method,
      headers: headers
    };
    if (opts.body !== undefined) {
      fetchOpts.body = typeof opts.body === 'string' ? opts.body : JSON.stringify(opts.body);
    }

    return fetch(jfAuth.serverUrl + path, fetchOpts).then(function(res) {
      if (res.status === 401) {
        const prevUrl = jfAuth.serverUrl;
        const prevUser = jfAuth.username || '';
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
    const serverUrl = normalizeJfUrl(serverUrlRaw);
    const username = String(usernameRaw || '').trim();
    const password = String(passwordRaw || '');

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
        const authObj = {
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

        if (isRemoteMode) {
          sendSyncPayload({
            type: 'cmd',
            action: 'set_jf_auth',
            auth: authObj
          });
        } else {
          publishState();
        }

        // Obtener nombre del servidor en segundo plano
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
    const artists = (Array.isArray(item.Artists) && item.Artists.length > 0)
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
    const artist = currentJfTrack.artist || 'Jellyfin';
    const pos = jfAudioQueue.length > 0 ? (' · ' + (jfQueueIndex + 1) + ' de ' + jfAudioQueue.length) : '';
    return artist + pos;
  }

  function startJfTrackStream(track, fromRemote) {
    if (!track || !jfAuth || !jfAuth.token) return;
    if (!fromRemote) audioUnlocked = true;

    currentJfTrack = track;
    jfTriedFallback = false;
    setAudioModeUI('jellyfin');

    trackTitle.textContent = track.name;
    trackArtist.textContent = getJfTrackSubtitle();
    if (artworkMonogram) artworkMonogram.textContent = 'JF';
    if (artworkSquircle) {
      artworkSquircle.style.background = 'linear-gradient(135deg, #aa5cc3 0%, #00a4dc 120%)';
    }
    const artId = track.albumId || track.id;
    const artUrl = artId
      ? (jfAuth.serverUrl + '/Items/' + encodeURIComponent(artId) + '/Images/Primary?maxWidth=180&quality=80')
      : '';
    setArtworkCover(artUrl);

    lastStatusText = 'Cargando audio Jellyfin...';
    streamStatus.textContent = lastStatusText;
    streamStatus.style.color = '#64d2ff';
    highlightActiveJfTrackInUI();
    publishState();

    const streamUrl = buildJfAudioPrimaryUrl(track.id);
    radioAudio.src = streamUrl;
    radioAudio.load();
    const p = radioAudio.play();
    if (p !== undefined) {
      p.then(function() {
        audioUnlocked = true;
        jfConsecutiveErrors = 0;
        setPlayingState(true, jfShuffle ? '● JELLYFIN · ALEATORIO' : '● JELLYFIN · MÚSICA');
        publishState();
      }).catch(function(err) {
        console.error('Error Jellyfin audio:', err);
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
      setPlayingState(true, jfShuffle ? '● JELLYFIN · ALEATORIO' : '● JELLYFIN · MÚSICA');
      publishState();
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

    if (jfShuffle) {
      if (startTrackId) {
        const first = tracksList.filter(function(t) { return t.id === startTrackId; });
        const rest = shuffleArray(tracksList.filter(function(t) { return t.id !== startTrackId; }));
        jfAudioQueue = first.concat(rest);
        jfQueueIndex = 0;
      } else {
        jfAudioQueue = shuffleArray(tracksList);
        jfQueueIndex = 0;
      }
    } else {
      jfAudioQueue = tracksList.slice();
      let idx = 0;
      if (startTrackId) {
        for (let i = 0; i < jfAudioQueue.length; i++) {
          if (jfAudioQueue[i].id === startTrackId) {
            idx = i;
            break;
          }
        }
      }
      jfQueueIndex = idx;
    }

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
    if (radioAudio.currentTime && radioAudio.currentTime > 4) {
      radioAudio.currentTime = 0;
      return;
    }
    jfQueueIndex = (jfQueueIndex - 1 + jfAudioQueue.length) % jfAudioQueue.length;
    startJfTrackStream(jfAudioQueue[jfQueueIndex], fromRemote);
  }

  function toggleJfShuffleState() {
    jfShuffle = !jfShuffle;
    localStorage.setItem('smartwall_jf_shuffle', jfShuffle ? 'true' : 'false');
    updateJfShuffleUI();
    if (currentJfTrack && jfAudioQueue.length > 0) {
      buildJfQueueAndPlay(jfAudioQueue, currentJfTrack.id, jfShuffle, false, jfCurrentContext);
    } else {
      publishState();
    }
  }

  function highlightActiveJfTrackInUI() {
    if (!jfContent) return;
    jfContent.querySelectorAll('.jf-track-row').forEach(function(row) {
      const tid = row.getAttribute('data-jf-track');
      const numEl = row.querySelector('.drive-track-num');
      if (currentJfTrack && tid === currentJfTrack.id) {
        row.classList.add('active');
        if (numEl) numEl.textContent = '▶';
      } else {
        row.classList.remove('active');
        if (numEl) numEl.textContent = row.getAttribute('data-jf-num') || '';
      }
    });
  }

  function buildJfViewPath(startIndex) {
    const uid = encodeURIComponent(jfAuth.userId);
    const start = startIndex || 0;
    const fields = 'PrimaryImageAspectRatio,BasicSyncInfo,RunTimeTicks,ProductionYear,Album,AlbumId,AlbumArtist,Artists,UserData,Container';

    if (jfActiveQuery) {
      return '/Users/' + uid + '/Items?SearchTerm=' + encodeURIComponent(jfActiveQuery) +
        '&IncludeItemTypes=Movie,Series,Episode,MusicAlbum,Audio,Playlist&Recursive=true&Limit=48&StartIndex=' + start +
        '&Fields=' + fields + '&ImageTypeLimit=1';
    }

    if (jfNavStack.length > 0) {
      const top = jfNavStack[jfNavStack.length - 1];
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
          '&IncludeItemTypes=MusicAlbum&Recursive=true&SortBy=ProductionYear,SortName&Limit=100&Fields=' + fields + '&ImageTypeLimit=1';
      }
      if (top.kind === 'playlist') {
        return '/Playlists/' + encodeURIComponent(top.id) + '/Items?UserId=' + uid +
          '&Limit=200&Fields=' + fields + '&ImageTypeLimit=1';
      }
    }

    if (activeJfTab === 'movies') {
      return '/Users/' + uid + '/Items?IncludeItemTypes=Movie&Recursive=true&SortBy=DateCreated,SortName&SortOrder=Descending&Limit=48&StartIndex=' + start +
        '&Fields=' + fields + '&ImageTypeLimit=1';
    }
    if (activeJfTab === 'series') {
      return '/Users/' + uid + '/Items?IncludeItemTypes=Series&Recursive=true&SortBy=SortName&SortOrder=Ascending&Limit=48&StartIndex=' + start +
        '&Fields=' + fields + '&ImageTypeLimit=1';
    }
    if (activeJfTab === 'playlists') {
      return '/Users/' + uid + '/Items?IncludeItemTypes=Playlist&Recursive=true&SortBy=SortName&SortOrder=Ascending&Limit=48&StartIndex=' + start +
        '&Fields=' + fields + '&ImageTypeLimit=1';
    }
    if (activeJfTab === 'resume') {
      return '/Users/' + uid + '/Items/Resume?Limit=30&MediaTypes=Video&Fields=' + fields + '&ImageTypeLimit=1';
    }

    // Music root tabs
    if (activeJfMusicSub === 'songs') {
      return '/Users/' + uid + '/Items?IncludeItemTypes=Audio&Recursive=true&SortBy=SortName&SortOrder=Ascending&Limit=80&StartIndex=' + start +
        '&Fields=' + fields;
    }
    if (activeJfMusicSub === 'artists') {
      return '/Artists/AlbumArtists?UserId=' + uid + '&SortBy=SortName&SortOrder=Ascending&Limit=48&StartIndex=' + start +
        '&Fields=' + fields + '&ImageTypeLimit=1';
    }
    return '/Users/' + uid + '/Items?IncludeItemTypes=MusicAlbum&Recursive=true&SortBy=DateCreated,SortName&SortOrder=Descending&Limit=48&StartIndex=' + start +
      '&Fields=' + fields + '&ImageTypeLimit=1';
  }

  function updateJfToolbarState(hasTracksInView) {
    if (jfMusicSubtabs) {
      const showSub = !jfActiveQuery && jfNavStack.length === 0 && activeJfTab === 'music';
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
        const namesMap = {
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
    const start = startIndex || 0;
    if (!append) {
      jfLoadedItems = [];
      jfCurrentViewTracks = [];
      if (jfContent) jfContent.innerHTML = '<div class="jf-empty-state">Cargando biblioteca desde Jellyfin...</div>';
      if (btnJfLoadMore) btnJfLoadMore.style.display = 'none';
    }

    updateJfToolbarState(false);

    const apiPath = buildJfViewPath(start);
    jfApiFetch(apiPath)
      .then(function(data) {
        const items = (data && Array.isArray(data.Items)) ? data.Items : [];
        jfTotalCount = (data && typeof data.TotalRecordCount === 'number') ? data.TotalRecordCount : items.length;

        // Si entramos a una serie con 1 sola temporada, saltar directo a episodios
        if (!append && jfNavStack.length > 0) {
          const top = jfNavStack[jfNavStack.length - 1];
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
          const showMore = jfTotalCount > jfLoadedItems.length && items.length > 0;
          btnJfLoadMore.style.display = showMore ? 'inline-flex' : 'none';
        }
      })
      .catch(function(err) {
        console.error('Jellyfin browse error:', err);
        if (jfContent && !append) {
          jfContent.innerHTML = '<div class="jf-empty-state">Error al cargar desde Jellyfin: ' + escapeHtml(err.message || '') + '</div>';
        }
      });
  }

  function renderJfItems(items) {
    if (!jfContent) return;
    if (!items || items.length === 0) {
      updateJfToolbarState(false);
      jfContent.innerHTML = '<div class="jf-empty-state">No hay elementos en esta sección.</div>';
      return;
    }

    const audioItems = items.filter(function(it) { return it.Type === 'Audio'; });
    const hasAudioTracks = audioItems.length > 0;
    const isAllEpisodes = items.every(function(it) { return it.Type === 'Episode'; });
    const isAllAudio = items.every(function(it) { return it.Type === 'Audio'; });

    if (hasAudioTracks) {
      const ctxTitle = jfNavStack.length > 0 ? jfNavStack[jfNavStack.length - 1].title : 'Jellyfin';
      jfCurrentViewTracks = audioItems.map(function(a) { return normalizeJfTrackItem(a, ctxTitle); });
    } else {
      jfCurrentViewTracks = [];
    }

    updateJfToolbarState(jfCurrentViewTracks.length > 0);

    let html = '';

    if (isAllEpisodes) {
      html += '<div class="jf-episode-list">';
      for (let i = 0; i < items.length; i++) {
        const ep = items[i];
        const imgUrl = getJfImageUrl(ep, 320);
        const epCode = 'T' + (ep.ParentIndexNumber || 1) + 'E' + (ep.IndexNumber || (i + 1));
        const dur = formatRuntimeMinutes(ep.RunTimeTicks);
        const pct = (ep.UserData && typeof ep.UserData.PlayedPercentage === 'number')
          ? Math.min(100, Math.round(ep.UserData.PlayedPercentage))
          : 0;
        html += '<button class="jf-episode-row" data-jf-idx="' + i + '" type="button">' +
          '<div class="jf-episode-thumb">' +
            (imgUrl ? '<img src="' + escapeHtml(imgUrl) + '" alt="" loading="lazy">' : '<span>🎬</span>') +
            (pct > 2 ? '<div class="jf-progress-bar"><div class="jf-progress-fill" style="width:' + pct + '%;"></div></div>' : '') +
          '</div>' +
          '<div class="jf-card-meta" style="padding:0;flex:1;">' +
            '<div class="jf-card-title">' + escapeHtml(epCode + ' · ' + (ep.Name || 'Episodio')) + '</div>' +
            '<div class="jf-card-sub">' + escapeHtml(dur || ep.SeriesName || 'Episodio') + '</div>' +
          '</div>' +
        '</button>';
      }
      html += '</div>';
    } else if (isAllAudio) {
      html += '<div class="jf-list-grid">';
      for (let t = 0; t < items.length; t++) {
        const trItem = items[t];
        const norm = jfCurrentViewTracks[t];
        const isAct = currentJfTrack && currentJfTrack.id === trItem.Id;
        const durStr = formatTicksDuration(trItem.RunTimeTicks);
        const trackNum = trItem.IndexNumber ? String(trItem.IndexNumber) : String(t + 1);
        html += '<button class="jf-track-row' + (isAct ? ' active' : '') + '" data-jf-idx="' + t + '" data-jf-track="' + escapeHtml(trItem.Id) + '" data-jf-num="' + escapeHtml(trackNum) + '" type="button">' +
          '<span class="drive-track-num">' + (isAct ? '▶' : escapeHtml(trackNum)) + '</span>' +
          '<div class="drive-track-meta">' +
            '<div class="drive-track-name">' + escapeHtml(norm.name) + '</div>' +
            '<div class="drive-track-folder">' + escapeHtml(norm.artist + (norm.album ? ' · ' + norm.album : '')) + '</div>' +
          '</div>' +
          (durStr ? '<span class="jf-track-dur">' + escapeHtml(durStr) + '</span>' : '') +
        '</button>';
      }
      html += '</div>';
    } else {
      // Mixed or Grid (Movies, Series, Seasons, Albums, Artists, Playlists, Resume, Search)
      const gridVideosAndFolders = [];
      const searchAudios = [];
      for (let k = 0; k < items.length; k++) {
        if (items[k].Type === 'Audio') {
          searchAudios.push({ item: items[k], origIdx: k });
        } else {
          gridVideosAndFolders.push({ item: items[k], origIdx: k });
        }
      }

      if (gridVideosAndFolders.length > 0) {
        const usePoster = gridVideosAndFolders.some(function(x) {
          return x.item.Type === 'Movie' || x.item.Type === 'Series' || x.item.Type === 'Episode' || x.item.Type === 'Season';
        });
        html += '<div class="' + (usePoster ? 'jf-poster-grid' : 'jf-square-grid') + '">';
        for (let g = 0; g < gridVideosAndFolders.length; g++) {
          const entry = gridVideosAndFolders[g];
          const it = entry.item;
          const img = getJfImageUrl(it, 340);
          const pct = (it.UserData && typeof it.UserData.PlayedPercentage === 'number')
            ? Math.min(100, Math.round(it.UserData.PlayedPercentage))
            : 0;
          let fallbackIcon = '🎬';
          let subText = it.ProductionYear ? String(it.ProductionYear) : '';
          let badgeText = '';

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
            const rt = formatRuntimeMinutes(it.RunTimeTicks);
            subText = [it.ProductionYear ? String(it.ProductionYear) : '', rt].filter(Boolean).join(' · ');
          }

          html += '<button class="jf-media-card" data-jf-idx="' + entry.origIdx + '" type="button">' +
            '<div class="' + (usePoster ? 'jf-poster-wrap' : 'jf-square-wrap') + '">' +
              (img
                ? '<img class="jf-card-img" src="' + escapeHtml(img) + '" alt="" loading="lazy">'
                : '<div class="jf-card-fallback">' + fallbackIcon + '</div>') +
              (badgeText ? '<span class="jf-card-badge">' + escapeHtml(badgeText) + '</span>' : '') +
              (pct > 2 ? '<div class="jf-progress-bar"><div class="jf-progress-fill" style="width:' + pct + '%;"></div></div>' : '') +
            '</div>' +
            '<div class="jf-card-meta">' +
              '<div class="jf-card-title">' + escapeHtml(it.Name || 'Sin título') + '</div>' +
              '<div class="jf-card-sub">' + escapeHtml(subText || ' ') + '</div>' +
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
        for (let a = 0; a < searchAudios.length; a++) {
          const entryA = searchAudios[a];
          const trA = entryA.item;
          const normA = normalizeJfTrackItem(trA, '');
          const isActA = currentJfTrack && currentJfTrack.id === trA.Id;
          const durA = formatTicksDuration(trA.RunTimeTicks);
          html += '<button class="jf-track-row' + (isActA ? ' active' : '') + '" data-jf-idx="' + entryA.origIdx + '" data-jf-track="' + escapeHtml(trA.Id) + '" data-jf-num="' + (a + 1) + '" type="button">' +
            '<span class="drive-track-num">' + (isActA ? '▶' : (a + 1)) + '</span>' +
            '<div class="drive-track-meta">' +
              '<div class="drive-track-name">' + escapeHtml(normA.name) + '</div>' +
              '<div class="drive-track-folder">' + escapeHtml(normA.artist + (normA.album ? ' · ' + normA.album : '')) + '</div>' +
            '</div>' +
            (durA ? '<span class="jf-track-dur">' + escapeHtml(durA) + '</span>' : '') +
          '</button>';
        }
        html += '</div>';
      }
    }

    jfContent.innerHTML = html;

    // Fallback visual si falla alguna portada
    jfContent.querySelectorAll('.jf-card-img, .jf-episode-thumb img').forEach(function(imgEl) {
      imgEl.addEventListener('error', function() {
        const parent = imgEl.parentNode;
        if (parent) {
          imgEl.style.display = 'none';
          const fb = document.createElement('div');
          fb.className = 'jf-card-fallback';
          fb.textContent = '🎬';
          parent.appendChild(fb);
        }
      });
    });

    // Click en tarjetas/filas
    jfContent.querySelectorAll('[data-jf-idx]').forEach(function(el) {
      el.addEventListener('click', function() {
        const idx = parseInt(el.getAttribute('data-jf-idx'), 10);
        const item = jfLoadedItems[idx];
        if (!item) return;
        handleJfItemClick(item);
      });
    });
  }

  function handleJfItemClick(item) {
    if (!item) return;

    if (item.Type === 'Series') {
      jfActiveQuery = '';
      if (inputJfSearch) inputJfSearch.value = '';
      jfNavStack.push({ kind: 'seasons', id: item.Id, title: item.Name || 'Serie' });
      loadJfCurrentView(0, false);
      return;
    }

    if (item.Type === 'Season') {
      const parentTop = jfNavStack.length > 0 ? jfNavStack[jfNavStack.length - 1] : null;
      const seriesId = item.SeriesId || (parentTop ? parentTop.id : '');
      const baseName = item.SeriesName || (parentTop ? parentTop.title : '');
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
      const top = jfNavStack.length > 0 ? jfNavStack[jfNavStack.length - 1] : null;
      const ctxType = top ? top.kind : 'songs';
      const ctxId = top ? top.id : '';
      const norm = normalizeJfTrackItem(item, top ? top.title : '');

      if (isRemoteMode) {
        if (modalJellyfin) modalJellyfin.style.display = 'none';
        elRemoteTrackTitle.textContent = norm.name;
        elRemoteTrackStatus.textContent = 'Reproduciendo en Jellyfin del iPad...';
        elRemoteTrackStatus.style.color = '#64d2ff';
        sendSyncPayload({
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
        const list = jfCurrentViewTracks.length > 0 ? jfCurrentViewTracks : [norm];
        buildJfQueueAndPlay(list, norm.id, jfShuffle, false, { type: ctxType, id: ctxId, name: norm.album || 'Jellyfin' });
      }
      return;
    }

    if (item.Type === 'Movie' || item.Type === 'Episode' || item.MediaType === 'Video') {
      if (isRemoteMode) {
        if (modalJellyfin) modalJellyfin.style.display = 'none';
        elRemoteTrackStatus.textContent = 'Abriendo "' + (item.Name || 'video') + '" en el iPad...';
        elRemoteTrackStatus.style.color = '#64d2ff';
        sendSyncPayload({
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
    const directProfiles = forceTranscode
      ? []
      : [
          {
            Container: 'mp4,m4v,mov',
            Type: 'Video',
            VideoCodec: 'h264',
            AudioCodec: 'aac,mp3'
          },
          {
            Container: 'mp3,aac,m4a',
            Type: 'Audio'
          }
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
            {
              Condition: 'EqualsAny',
              Property: 'VideoProfile',
              Value: 'high|main|baseline|constrained baseline',
              IsRequired: false
            },
            {
              Condition: 'LessThanEqual',
              Property: 'VideoLevel',
              Value: '41',
              IsRequired: false
            },
            {
              Condition: 'LessThanEqual',
              Property: 'Width',
              Value: String(maxWidth),
              IsRequired: true
            },
            {
              Condition: 'LessThanEqual',
              Property: 'Height',
              Value: String(maxHeight),
              IsRequired: true
            },
            {
              Condition: 'LessThanEqual',
              Property: 'VideoBitDepth',
              Value: '8',
              IsRequired: false
            },
            {
              Condition: 'NotEquals',
              Property: 'IsAnamorphic',
              Value: 'true',
              IsRequired: false
            },
            {
              Condition: 'NotEquals',
              Property: 'IsInterlaced',
              Value: 'true',
              IsRequired: false
            }
          ]
        },
        {
          Type: 'VideoAudio',
          Codec: 'aac',
          Conditions: [
            {
              Condition: 'LessThanEqual',
              Property: 'AudioChannels',
              Value: '2',
              IsRequired: false
            }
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
    let url = String(relOrAbs);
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
    const raw = String(ms.Container).toLowerCase().split(',')[0].trim();
    if (raw === 'mp4' || raw === 'm4v' || raw === 'mov') return raw;
    return 'mp4';
  }

  function requestJfPlaybackInfo(itemId, quality, subtitleIdx, existingMediaSourceId) {
    const preset = getJfQualityPreset(quality);
    const needEncodeSubs = typeof subtitleIdx === 'number' && subtitleIdx >= 0;
    const forceTranscode = preset.forceTranscode || needEncodeSubs;

    const payload = {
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
    const safeCont = container || 'mp4';
    const msId = mediaSourceId || itemId;
    return jfAuth.serverUrl + '/Videos/' + encodeURIComponent(itemId) +
      '/stream.' + safeCont + '?Static=true&MediaSourceId=' + encodeURIComponent(msId) +
      '&DeviceId=' + encodeURIComponent(jfDeviceId) +
      '&api_key=' + encodeURIComponent(jfAuth.token);
  }

  function tryJfAutoPlayIfWanted() {
    if (!jfWantAutoPlay || !jfVideoEl || !jfCurrentVideoState) return;
    if (jfVideoEl.paused) {
      try {
        const p = jfVideoEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function() {});
        }
      } catch (e) {}
    }
  }

  function buildJfVideoCandidates(info, itemId, quality, subtitleIdx) {
    if (!jfAuth || !jfAuth.serverUrl || !jfAuth.token) return [];
    const ms = (info && Array.isArray(info.MediaSources) && info.MediaSources.length > 0) ? info.MediaSources[0] : null;
    const mediaSourceId = (ms && ms.Id) ? ms.Id : itemId;
    const playSessionId = (info && info.PlaySessionId) ? info.PlaySessionId : ('ps-' + Date.now());
    const preset = getJfQualityPreset(quality);
    const vBitrate = Math.max(500000, preset.maxBitrate - 128000);
    const container = getSafeDirectContainer(ms);

    const directUrl = buildJfDirectStreamUrl(itemId, mediaSourceId, container);

    const transcodingUrl = (ms && ms.TranscodingUrl) ? resolveJfAbsoluteUrl(ms.TranscodingUrl) : '';

    let progressiveMp4Url = jfAuth.serverUrl + '/Videos/' + encodeURIComponent(itemId) +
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

    const rawList = [];
    const pushUnique = function(label, url) {
      if (!url) return;
      for (let i = 0; i < rawList.length; i++) {
        if (rawList[i].url === url) return;
      }
      rawList.push({ label: label, url: url });
    };

    const hasSubs = typeof subtitleIdx === 'number' && subtitleIdx >= 0;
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
    const list = jfCurrentVideoState.candidates || [];
    if (idx < 0 || idx >= list.length) return;

    const cand = list[idx];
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
    const p = jfVideoEl.play();
    if (p && typeof p.then === 'function') {
      p.then(function() {
        if (jfCurrentVideoState && jfCurrentVideoState.candidateIdx === idx && jfVideoStatus) {
          jfVideoStatus.style.display = 'none';
        }
      }).catch(function(err) {
        const msg = String(err || '');
        const isAutoplayBlock = (err && err.name === 'NotAllowedError') ||
          msg.indexOf('not allowed') !== -1 ||
          msg.indexOf('gesture') !== -1;
        if (isAutoplayBlock && jfCurrentVideoState && jfCurrentVideoState.candidateIdx === idx && jfVideoStatus) {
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
    const st = jfCurrentVideoState;
    const q = jfVideoQuality ? jfVideoQuality.value : 'direct';
    const subIdxRaw = jfVideoSubs ? parseInt(jfVideoSubs.value, 10) : -1;
    const subIdx = isNaN(subIdxRaw) ? -1 : subIdxRaw;
    jfWantAutoPlay = true;

    if (st.hasRequestedOnce && st.playSessionId && !keepPlayingDirect) {
      stopPreviousJfEncoding(st.playSessionId);
    }

    st.requestSeq = (st.requestSeq || 0) + 1;
    const reqSeq = st.requestSeq;
    st.hasRequestedOnce = true;

    if (!keepPlayingDirect && jfVideoStatus) {
      jfVideoStatus.textContent = 'Negociando formato con Jellyfin...';
      jfVideoStatus.style.display = 'block';
    }

    requestJfPlaybackInfo(st.itemId, q, subIdx, st.mediaSourceId !== st.itemId ? st.mediaSourceId : '')
      .then(function(info) {
        if (!jfCurrentVideoState || jfCurrentVideoState.requestSeq !== reqSeq) return;
        const ms = (info && Array.isArray(info.MediaSources) && info.MediaSources.length > 0) ? info.MediaSources[0] : null;
        if (ms && ms.Id) jfCurrentVideoState.mediaSourceId = ms.Id;
        if (info && info.PlaySessionId) jfCurrentVideoState.playSessionId = info.PlaySessionId;

        if (populateSubs && jfVideoSubs) {
          let subHtml = '<option value="-1" selected>Sin subtítulos</option>';
          const streams = (ms && Array.isArray(ms.MediaStreams)) ? ms.MediaStreams : [];
          for (let s = 0; s < streams.length; s++) {
            const stream = streams[s];
            if (stream.Type === 'Subtitle') {
              const label = stream.DisplayTitle || stream.Language || ('Subtítulo #' + stream.Index);
              subHtml += '<option value="' + stream.Index + '">' + escapeHtml(label) + '</option>';
            }
          }
          jfVideoSubs.innerHTML = subHtml;
          jfVideoSubs.value = '-1';
        }

        const fullCandidates = buildJfVideoCandidates(info, st.itemId, q, subIdx);
        if (keepPlayingDirect && jfCurrentVideoState.candidateIdx === 0) {
          // Mantener reproducción directa iniciada dentro del toque del usuario; agregar fallbacks atrás
          const currentCand = (jfCurrentVideoState.candidates && jfCurrentVideoState.candidates[0])
            ? jfCurrentVideoState.candidates[0]
            : null;
          const merged = currentCand ? [currentCand] : [];
          for (let i = 0; i < fullCandidates.length; i++) {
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

    // Pausar audio de fondo antes de reproducir película/serie
    if (isPlaying) {
      if (audioMode === 'drive') {
        pauseDriveStream();
      } else if (audioMode === 'jellyfin') {
        pauseJfAudioStream();
      } else {
        stopStream();
      }
    }

    if (modalJellyfin) modalJellyfin.style.display = 'none';
    if (modalJfVideo) {
      modalJfVideo.classList.remove('theater-mode');
      modalJfVideo.style.display = 'flex';
    }
    if (jfVideoFloatingBar) jfVideoFloatingBar.style.display = 'none';

    let titleText = item.Name || 'Video Jellyfin';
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
    }

    const resumeTicks = (item.UserData && item.UserData.PlaybackPositionTicks) ? item.UserData.PlaybackPositionTicks : 0;
    const resumeSec = resumeTicks > 300000000 ? Math.floor(resumeTicks / 10000000) : 0;

    if (resumeSec > 30 && jfVideoResumeBar && jfVideoResumeText) {
      jfVideoResumeText.textContent = 'Visto hasta ' + formatTicksDuration(resumeTicks);
      jfVideoResumeBar.style.display = 'flex';
    } else if (jfVideoResumeBar) {
      jfVideoResumeBar.style.display = 'none';
    }

    const initialContainer = getSafeDirectContainer({ Container: item.Container });
    const immediateDirectUrl = buildJfDirectStreamUrl(item.Id, item.Id, initialContainer);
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

    // Iniciar Directo (MP4) de forma síncrona dentro del toque para conservar el permiso de autoplay en Safari iOS 12
    if (immediateDirectUrl) {
      tryPlayJfVideoCandidate(0, 0);
      loadVideoWithCurrentSettings(0, true, true);
    } else {
      loadVideoWithCurrentSettings(0, true, false);
    }
  }

  function closeJfVideoPlayer() {
    const st = jfCurrentVideoState;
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

    let posTicks = 0;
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
    const selectedVal = jfVideoSubs ? jfVideoSubs.value : '-1';
    if (selectedVal === '-1') {
      for (let i = 0; i < jfVideoEl.textTracks.length; i++) {
        try {
          jfVideoEl.textTracks[i].mode = 'disabled';
        } catch (e) {}
      }
    }
  }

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
        const target = pendingVideoSeekSec;
        pendingVideoSeekSec = 0;
        try {
          jfVideoEl.currentTime = target;
        } catch (e) {}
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
      const src = jfVideoEl.getAttribute('src') || '';
      if (!jfCurrentVideoState || src.indexOf('http') !== 0) return;

      const list = jfCurrentVideoState.candidates || [];
      const nextIdx = (jfCurrentVideoState.candidateIdx || 0) + 1;
      if (nextIdx < list.length) {
        tryPlayJfVideoCandidate(nextIdx, pendingVideoSeekSec);
        return;
      }

      const code = jfVideoEl.error ? jfVideoEl.error.code : 0;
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

  if (btnJfVideoClose) {
    btnJfVideoClose.addEventListener('click', closeJfVideoPlayer);
  }
  if (btnJfVideoFloatClose) {
    btnJfVideoFloatClose.addEventListener('click', closeJfVideoPlayer);
  }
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
      const cur = (jfVideoEl && jfVideoEl.currentTime) ? Math.floor(jfVideoEl.currentTime) : 0;
      loadVideoWithCurrentSettings(cur, false);
    });
  }
  if (jfVideoSubs) {
    jfVideoSubs.addEventListener('change', function() {
      const cur = (jfVideoEl && jfVideoEl.currentTime) ? Math.floor(jfVideoEl.currentTime) : 0;
      loadVideoWithCurrentSettings(cur, false);
    });
  }
  if (btnJfVideoResume) {
    btnJfVideoResume.addEventListener('click', function() {
      if (!jfCurrentVideoState || !jfCurrentVideoState.resumeSec) return;
      const target = jfCurrentVideoState.resumeSec;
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

  function openJellyfinModal() {
    updateJfAuthUI();
    updateJfShuffleUI();
    if (modalJellyfin) modalJellyfin.style.display = 'flex';
    const hasAuth = Boolean(jfAuth && jfAuth.token && jfAuth.serverUrl);
    if (hasAuth && jfLoadedItems.length === 0) {
      loadJfCurrentView(0, false);
    } else if (!hasAuth && isRemoteMode && !hasRequestedJfAuth) {
      hasRequestedJfAuth = true;
      sendSyncPayload({ type: 'cmd', action: 'get_jf_auth' });
    }
  }

  const btnJellyfinTile = document.getElementById('btn-jellyfin-tile');
  if (btnJellyfinTile) {
    btnJellyfinTile.addEventListener('click', openJellyfinModal);
  }
  const btnRemoteJellyfin = document.getElementById('btn-remote-jellyfin');
  if (btnRemoteJellyfin) {
    btnRemoteJellyfin.addEventListener('click', openJellyfinModal);
  }
  const btnRemoteJellyfinTile = document.getElementById('btn-remote-jellyfin-tile');
  if (btnRemoteJellyfinTile) {
    btnRemoteJellyfinTile.addEventListener('click', openJellyfinModal);
  }

  if (btnJfSettings) {
    btnJfSettings.addEventListener('click', function() {
      if (!jfAuthPanel) return;
      const isHidden = jfAuthPanel.style.display === 'none';
      jfAuthPanel.style.display = isHidden ? 'block' : 'none';
    });
  }

  if (btnJfLogin) {
    btnJfLogin.addEventListener('click', function() {
      loginJellyfin(
        inputJfUrl ? inputJfUrl.value : 'https://jellyfin.jifacorp.cl',
        inputJfUser ? inputJfUser.value : '',
        inputJfPass ? inputJfPass.value : ''
      );
    });
  }

  if (inputJfPass) {
    inputJfPass.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        loginJellyfin(
          inputJfUrl ? inputJfUrl.value : 'https://jellyfin.jifacorp.cl',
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
      const prevUrl = (jfAuth && jfAuth.serverUrl) ? jfAuth.serverUrl : 'https://jellyfin.jifacorp.cl';
      saveJfAuth(null);
      jfLoadedItems = [];
      jfCurrentViewTracks = [];
      jfNavStack = [];
      if (inputJfUrl) inputJfUrl.value = prevUrl;
      if (jfAuthStatus) {
        jfAuthStatus.textContent = 'Sesión cerrada.';
        jfAuthStatus.style.color = 'rgba(235, 235, 245, 0.6)';
      }
      if (!isRemoteMode) publishState();
    });
  }

  if (jfTabs) {
    jfTabs.querySelectorAll('.filter-pill').forEach(function(pill) {
      pill.addEventListener('click', function() {
        jfTabs.querySelectorAll('.filter-pill').forEach(function(p) { p.classList.remove('active'); });
        pill.classList.add('active');
        activeJfTab = pill.getAttribute('data-jftab') || 'movies';
        jfNavStack = [];
        jfActiveQuery = '';
        if (inputJfSearch) inputJfSearch.value = '';
        loadJfCurrentView(0, false);
      });
    });
  }

  if (jfMusicSubtabs) {
    jfMusicSubtabs.querySelectorAll('.jf-subtab-pill').forEach(function(pill) {
      pill.addEventListener('click', function() {
        jfMusicSubtabs.querySelectorAll('.jf-subtab-pill').forEach(function(p) { p.classList.remove('active'); });
        pill.classList.add('active');
        activeJfMusicSub = pill.getAttribute('data-jfmusicsub') || 'albums';
        jfNavStack = [];
        jfActiveQuery = '';
        if (inputJfSearch) inputJfSearch.value = '';
        loadJfCurrentView(0, false);
      });
    });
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
      const val = String(inputJfSearch.value || '').trim();
      jfSearchTimer = setTimeout(function() {
        jfActiveQuery = val;
        loadJfCurrentView(0, false);
      }, 360);
    });
  }

  if (btnJfPlayAll) {
    btnJfPlayAll.addEventListener('click', function() {
      if (jfCurrentViewTracks.length === 0) return;
      const top = jfNavStack.length > 0 ? jfNavStack[jfNavStack.length - 1] : null;
      if (isRemoteMode) {
        if (modalJellyfin) modalJellyfin.style.display = 'none';
        elRemoteTrackStatus.textContent = 'Iniciando música Jellyfin en el iPad...';
        elRemoteTrackStatus.style.color = '#64d2ff';
        sendSyncPayload({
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
      if (isRemoteMode) {
        jfShuffle = !jfShuffle;
        updateJfShuffleUI();
        sendSyncPayload({ type: 'cmd', action: 'jf_toggle_shuffle' });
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

  // ==========================================
  // 6. HOGAR INTELIGENTE (APPLE HOME)
  // ==========================================
  const deviceTiles = document.querySelectorAll('#dashboard-view .home-tile[data-device]');
  const elCount = document.getElementById('active-devices-count');

  function getDevicesStateMap() {
    const map = {};
    deviceTiles.forEach(function(tile) {
      const id = tile.getAttribute('data-device');
      if (id) map[id] = tile.classList.contains('on');
    });
    return map;
  }

  function updateDeviceCount() {
    const active = document.querySelectorAll('#dashboard-view .home-tile[data-device].on').length;
    elCount.textContent = active > 0 ? (active + (active === 1 ? ' encendido' : ' encendidos')) : '';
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

  // ==========================================
  // 6B. TEMPORIZADOR (5 MIN · 10 MIN · PERSONALIZAR)
  // ==========================================
  const widgetTimer = document.getElementById('widget-timer');
  const elTimerDisplay = document.getElementById('timer-display');
  const elTimerStatusText = document.getElementById('timer-status-text');
  const elTimerActiveBtns = document.getElementById('timer-active-btns');
  const btnTimerToggle = document.getElementById('btn-timer-toggle');
  const btnTimerReset = document.getElementById('btn-timer-reset');
  const btnTimer5 = document.getElementById('btn-timer-5');
  const btnTimer10 = document.getElementById('btn-timer-10');
  const btnTimerCustom = document.getElementById('btn-timer-custom');

  const elRemoteTimerDisplay = document.getElementById('remote-timer-display');
  const elRemoteTimerStatus = document.getElementById('remote-timer-status');
  const btnRemoteTimer5 = document.getElementById('btn-remote-timer-5');
  const btnRemoteTimer10 = document.getElementById('btn-remote-timer-10');
  const btnRemoteTimerCustom = document.getElementById('btn-remote-timer-custom');
  const btnRemoteTimerToggle = document.getElementById('btn-remote-timer-toggle');
  const btnRemoteTimerReset = document.getElementById('btn-remote-timer-reset');

  const modalTimer = document.getElementById('modal-timer');
  const inputTimerMins = document.getElementById('input-timer-mins');
  const inputTimerSecs = document.getElementById('input-timer-secs');
  const inputTimerLabel = document.getElementById('input-timer-label');
  const btnTimerCustomStart = document.getElementById('btn-timer-custom-start');

  let timerState = {
    status: 'idle',
    totalSec: 0,
    remainingSec: 0,
    endAt: 0,
    label: '',
    activePreset: 0
  };
  let timerAudioCtx = null;
  let timerAlarmInterval = null;
  let timerAlarmCount = 0;

  function formatTimerClock(sec) {
    const safe = Math.max(0, Math.floor(sec || 0));
    const hrs = Math.floor(safe / 3600);
    const mins = Math.floor((safe % 3600) / 60);
    const secs = safe % 60;
    if (hrs > 0) {
      return hrs + ':' + pad2(mins) + ':' + pad2(secs);
    }
    return pad2(mins) + ':' + pad2(secs);
  }

  function unlockTimerAudio() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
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
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!timerAudioCtx) timerAudioCtx = new Ctx();
      if (timerAudioCtx.state === 'suspended' && typeof timerAudioCtx.resume === 'function') {
        timerAudioCtx.resume();
      }

      const now = timerAudioCtx.currentTime;
      const notes = [880, 1108.73, 1318.51];
      for (let i = 0; i < notes.length; i++) {
        const osc = timerAudioCtx.createOscillator();
        const gain = timerAudioCtx.createGain();
        const start = now + i * 0.14;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[i], start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.28, start + 0.02);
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
    if (isRemoteMode) return;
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

  function saveTimerState() {
    if (isRemoteMode) return;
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
    const rem = getLiveTimerRemainingSec();
    const formatted = formatTimerClock(rem);
    const st = timerState.status;
    const isRunning = st === 'running';
    const isPaused = st === 'paused';
    const isRinging = st === 'ringing';
    const isActive = isRunning || isPaused || isRinging;

    let statusText = '';
    if (isRunning) {
      statusText = timerState.label ? timerState.label : 'En marcha';
    } else if (isPaused) {
      statusText = (timerState.label ? timerState.label + ' · ' : '') + 'En pausa';
    } else if (isRinging) {
      statusText = '🔔 ' + (timerState.label ? timerState.label + ' · ' : '') + '¡Tiempo terminado!';
    }

    if (elTimerDisplay) elTimerDisplay.textContent = formatted;
    if (elTimerStatusText) elTimerStatusText.textContent = statusText;
    if (widgetTimer) {
      widgetTimer.classList.toggle('running', isRunning);
      widgetTimer.classList.toggle('ringing', isRinging);
    }
    if (elTimerActiveBtns) elTimerActiveBtns.style.display = isActive ? 'flex' : 'none';
    if (btnTimerToggle) {
      btnTimerToggle.style.display = isRinging ? 'none' : 'inline-flex';
      btnTimerToggle.textContent = isRunning ? '⏸' : '▶';
    }
    if (btnTimer5) btnTimer5.classList.toggle('active', isActive && timerState.activePreset === 5);
    if (btnTimer10) btnTimer10.classList.toggle('active', isActive && timerState.activePreset === 10);
    if (btnTimerCustom) btnTimerCustom.classList.toggle('active', isActive && timerState.activePreset === 0);

    // Remoto
    if (elRemoteTimerDisplay) elRemoteTimerDisplay.textContent = formatted;
    if (elRemoteTimerStatus) elRemoteTimerStatus.textContent = statusText;
    if (btnRemoteTimerToggle) {
      btnRemoteTimerToggle.style.display = (isRunning || isPaused) ? 'inline-flex' : 'none';
      btnRemoteTimerToggle.textContent = isRunning ? '⏸' : '▶';
    }
    if (btnRemoteTimerReset) {
      btnRemoteTimerReset.style.display = isActive ? 'inline-flex' : 'none';
    }
    if (btnRemoteTimer5) btnRemoteTimer5.classList.toggle('active', isActive && timerState.activePreset === 5);
    if (btnRemoteTimer10) btnRemoteTimer10.classList.toggle('active', isActive && timerState.activePreset === 10);
  }

  function startTimer(seconds, label, presetMins) {
    const secs = Math.max(1, Math.floor(seconds || 0));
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
    publishState();
  }

  function toggleTimerPause() {
    unlockTimerAudio();
    if (timerState.status === 'running') {
      const rem = getLiveTimerRemainingSec();
      timerState.status = 'paused';
      timerState.remainingSec = rem;
      timerState.endAt = 0;
    } else if (timerState.status === 'paused' && timerState.remainingSec > 0) {
      timerState.status = 'running';
      timerState.endAt = Date.now() + timerState.remainingSec * 1000;
    }
    saveTimerState();
    renderTimerUI();
    publishState();
  }

  function resetTimer() {
    stopTimerAlarm();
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
    publishState();
  }

  // Cargar temporizador guardado si el iPad se recargó
  if (!isRemoteMode) {
    try {
      const savedTimer = JSON.parse(localStorage.getItem('smartwall_timer_state') || 'null');
      if (savedTimer && savedTimer.status) {
        if (savedTimer.status === 'running' && savedTimer.endAt > 0) {
          const left = Math.ceil((savedTimer.endAt - Date.now()) / 1000);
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

  setInterval(function() {
    if (timerState.status === 'running') {
      const rem = getLiveTimerRemainingSec();
      timerState.remainingSec = rem;
      if (rem <= 0 && !isRemoteMode) {
        timerState.status = 'ringing';
        timerState.remainingSec = 0;
        timerState.endAt = 0;
        saveTimerState();
        renderTimerUI();
        startTimerAlarm();
        publishState();
      } else {
        renderTimerUI();
      }
    }
  }, 250);

  function openTimerCustomModal() {
    if (modalTimer) modalTimer.style.display = 'flex';
  }

  if (btnTimer5) {
    btnTimer5.addEventListener('click', function() {
      startTimer(5 * 60, '', 5);
    });
  }
  if (btnTimer10) {
    btnTimer10.addEventListener('click', function() {
      startTimer(10 * 60, '', 10);
    });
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

  // Botones del control remoto para temporizador
  if (btnRemoteTimer5) {
    btnRemoteTimer5.addEventListener('click', function() {
      sendSyncPayload({ type: 'cmd', action: 'timer_start', seconds: 300, label: '', preset: 5 });
    });
  }
  if (btnRemoteTimer10) {
    btnRemoteTimer10.addEventListener('click', function() {
      sendSyncPayload({ type: 'cmd', action: 'timer_start', seconds: 600, label: '', preset: 10 });
    });
  }
  if (btnRemoteTimerCustom) {
    btnRemoteTimerCustom.addEventListener('click', openTimerCustomModal);
  }
  if (btnRemoteTimerToggle) {
    btnRemoteTimerToggle.addEventListener('click', function() {
      sendSyncPayload({ type: 'cmd', action: 'timer_toggle' });
    });
  }
  if (btnRemoteTimerReset) {
    btnRemoteTimerReset.addEventListener('click', function() {
      sendSyncPayload({ type: 'cmd', action: 'timer_reset' });
    });
  }

  // Modal Personalizar Temporizador
  const timerChipPills = document.querySelectorAll('#timer-quick-chips .filter-pill');
  timerChipPills.forEach(function(chip) {
    chip.addEventListener('click', function() {
      timerChipPills.forEach(function(c) { c.classList.remove('active'); });
      chip.classList.add('active');
      const m = parseInt(chip.getAttribute('data-mins'), 10) || 1;
      if (inputTimerMins) inputTimerMins.value = String(m);
      if (inputTimerSecs) inputTimerSecs.value = '0';
    });
  });

  function stepInputValue(inputEl, delta, minVal, maxVal, wrap) {
    if (!inputEl) return;
    let cur = parseInt(inputEl.value, 10);
    if (isNaN(cur)) cur = 0;
    let next = cur + delta;
    if (wrap) {
      if (next > maxVal) next = minVal;
      if (next < minVal) next = maxVal;
    } else {
      if (next > maxVal) next = maxVal;
      if (next < minVal) next = minVal;
    }
    inputEl.value = String(next);
  }

  const btnTimerMinDown = document.getElementById('btn-timer-min-down');
  const btnTimerMinUp = document.getElementById('btn-timer-min-up');
  const btnTimerSecDown = document.getElementById('btn-timer-sec-down');
  const btnTimerSecUp = document.getElementById('btn-timer-sec-up');

  if (btnTimerMinDown) btnTimerMinDown.addEventListener('click', function() { stepInputValue(inputTimerMins, -1, 0, 999, false); });
  if (btnTimerMinUp) btnTimerMinUp.addEventListener('click', function() { stepInputValue(inputTimerMins, 1, 0, 999, false); });
  if (btnTimerSecDown) btnTimerSecDown.addEventListener('click', function() { stepInputValue(inputTimerSecs, -5, 0, 55, true); });
  if (btnTimerSecUp) btnTimerSecUp.addEventListener('click', function() { stepInputValue(inputTimerSecs, 5, 0, 55, true); });

  if (btnTimerCustomStart) {
    btnTimerCustomStart.addEventListener('click', function() {
      const m = Math.max(0, parseInt(inputTimerMins ? inputTimerMins.value : '0', 10) || 0);
      const s = Math.max(0, Math.min(59, parseInt(inputTimerSecs ? inputTimerSecs.value : '0', 10) || 0));
      const total = m * 60 + s;
      if (total <= 0) return;
      const lbl = inputTimerLabel ? String(inputTimerLabel.value || '').trim() : '';
      if (modalTimer) modalTimer.style.display = 'none';

      if (isRemoteMode) {
        sendSyncPayload({ type: 'cmd', action: 'timer_start', seconds: total, label: lbl, preset: 0 });
      } else {
        startTimer(total, lbl, 0);
      }
    });
  }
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
  // 6B. TEMPORIZADOR (5 MIN · 10 MIN · PERSONALIZAR)
  // ==========================================
  const widgetTimer = document.getElementById('widget-timer');
  const elTimerDisplay = document.getElementById('timer-display');
  const elTimerStatusText = document.getElementById('timer-status-text');
  const elTimerActiveBtns = document.getElementById('timer-active-btns');
  const btnTimerToggle = document.getElementById('btn-timer-toggle');
  const btnTimerReset = document.getElementById('btn-timer-reset');
  const btnTimer5 = document.getElementById('btn-timer-5');
  const btnTimer10 = document.getElementById('btn-timer-10');
  const btnTimerCustom = document.getElementById('btn-timer-custom');

  const elRemoteTimerDisplay = document.getElementById('remote-timer-display');
  const elRemoteTimerStatus = document.getElementById('remote-timer-status');
  const btnRemoteTimer5 = document.getElementById('btn-remote-timer-5');
  const btnRemoteTimer10 = document.getElementById('btn-remote-timer-10');
  const btnRemoteTimerCustom = document.getElementById('btn-remote-timer-custom');
  const btnRemoteTimerToggle = document.getElementById('btn-remote-timer-toggle');
  const btnRemoteTimerReset = document.getElementById('btn-remote-timer-reset');

  const modalTimer = document.getElementById('modal-timer');
  const inputTimerMins = document.getElementById('input-timer-mins');
  const inputTimerSecs = document.getElementById('input-timer-secs');
  const inputTimerLabel = document.getElementById('input-timer-label');
  const btnTimerCustomStart = document.getElementById('btn-timer-custom-start');

  let timerState = {
    status: 'idle',
    totalSec: 0,
    remainingSec: 0,
    endAt: 0,
    label: '',
    activePreset: 0
  };
  let timerAudioCtx = null;
  let timerAlarmInterval = null;
  let timerAlarmCount = 0;

  function formatTimerClock(sec) {
    const safe = Math.max(0, Math.floor(sec || 0));
    const hrs = Math.floor(safe / 3600);
    const mins = Math.floor((safe % 3600) / 60);
    const secs = safe % 60;
    if (hrs > 0) {
      return hrs + ':' + pad2(mins) + ':' + pad2(secs);
    }
    return pad2(mins) + ':' + pad2(secs);
  }

  function unlockTimerAudio() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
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
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!timerAudioCtx) timerAudioCtx = new Ctx();
      if (timerAudioCtx.state === 'suspended' && typeof timerAudioCtx.resume === 'function') {
        timerAudioCtx.resume();
      }

      const now = timerAudioCtx.currentTime;
      const notes = [880, 1108.73, 1318.51];
      for (let i = 0; i < notes.length; i++) {
        const osc = timerAudioCtx.createOscillator();
        const gain = timerAudioCtx.createGain();
        const start = now + i * 0.14;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[i], start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.28, start + 0.02);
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
    if (isRemoteMode) return;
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

  function saveTimerState() {
    if (isRemoteMode) return;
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
    const rem = getLiveTimerRemainingSec();
    const formatted = formatTimerClock(rem);
    const st = timerState.status;
    const isRunning = st === 'running';
    const isPaused = st === 'paused';
    const isRinging = st === 'ringing';
    const isActive = isRunning || isPaused || isRinging;

    let statusText = '';
    if (isRunning) {
      statusText = timerState.label ? timerState.label : 'En marcha';
    } else if (isPaused) {
      statusText = (timerState.label ? timerState.label + ' · ' : '') + 'En pausa';
    } else if (isRinging) {
      statusText = '🔔 ' + (timerState.label ? timerState.label + ' · ' : '') + '¡Tiempo terminado!';
    }

    if (elTimerDisplay) elTimerDisplay.textContent = formatted;
    if (elTimerStatusText) elTimerStatusText.textContent = statusText;
    if (widgetTimer) {
      widgetTimer.classList.toggle('running', isRunning);
      widgetTimer.classList.toggle('ringing', isRinging);
    }
    if (elTimerActiveBtns) elTimerActiveBtns.style.display = isActive ? 'flex' : 'none';
    if (btnTimerToggle) {
      btnTimerToggle.style.display = isRinging ? 'none' : 'inline-flex';
      btnTimerToggle.textContent = isRunning ? '⏸' : '▶';
    }
    if (btnTimer5) btnTimer5.classList.toggle('active', isActive && timerState.activePreset === 5);
    if (btnTimer10) btnTimer10.classList.toggle('active', isActive && timerState.activePreset === 10);
    if (btnTimerCustom) btnTimerCustom.classList.toggle('active', isActive && timerState.activePreset === 0);

    // Remoto
    if (elRemoteTimerDisplay) elRemoteTimerDisplay.textContent = formatted;
    if (elRemoteTimerStatus) elRemoteTimerStatus.textContent = statusText;
    if (btnRemoteTimerToggle) {
      btnRemoteTimerToggle.style.display = (isRunning || isPaused) ? 'inline-flex' : 'none';
      btnRemoteTimerToggle.textContent = isRunning ? '⏸' : '▶';
    }
    if (btnRemoteTimerReset) {
      btnRemoteTimerReset.style.display = isActive ? 'inline-flex' : 'none';
    }
    if (btnRemoteTimer5) btnRemoteTimer5.classList.toggle('active', isActive && timerState.activePreset === 5);
    if (btnRemoteTimer10) btnRemoteTimer10.classList.toggle('active', isActive && timerState.activePreset === 10);
  }

  function startTimer(seconds, label, presetMins) {
    const secs = Math.max(1, Math.floor(seconds || 0));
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
    publishState();
  }

  function toggleTimerPause() {
    unlockTimerAudio();
    if (timerState.status === 'running') {
      const rem = getLiveTimerRemainingSec();
      timerState.status = 'paused';
      timerState.remainingSec = rem;
      timerState.endAt = 0;
    } else if (timerState.status === 'paused' && timerState.remainingSec > 0) {
      timerState.status = 'running';
      timerState.endAt = Date.now() + timerState.remainingSec * 1000;
    }
    saveTimerState();
    renderTimerUI();
    publishState();
  }

  function resetTimer() {
    stopTimerAlarm();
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
    publishState();
  }

  // Cargar temporizador guardado si el iPad se recargó
  if (!isRemoteMode) {
    try {
      const savedTimer = JSON.parse(localStorage.getItem('smartwall_timer_state') || 'null');
      if (savedTimer && savedTimer.status) {
        if (savedTimer.status === 'running' && savedTimer.endAt > 0) {
          const left = Math.ceil((savedTimer.endAt - Date.now()) / 1000);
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

  setInterval(function() {
    if (timerState.status === 'running') {
      const rem = getLiveTimerRemainingSec();
      timerState.remainingSec = rem;
      if (rem <= 0 && !isRemoteMode) {
        timerState.status = 'ringing';
        timerState.remainingSec = 0;
        timerState.endAt = 0;
        saveTimerState();
        renderTimerUI();
        startTimerAlarm();
        publishState();
      } else {
        renderTimerUI();
      }
    }
  }, 250);

  function openTimerCustomModal() {
    if (modalTimer) modalTimer.style.display = 'flex';
  }

  if (btnTimer5) {
    btnTimer5.addEventListener('click', function() {
      startTimer(5 * 60, '', 5);
    });
  }
  if (btnTimer10) {
    btnTimer10.addEventListener('click', function() {
      startTimer(10 * 60, '', 10);
    });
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

  // Botones del control remoto para temporizador
  if (btnRemoteTimer5) {
    btnRemoteTimer5.addEventListener('click', function() {
      sendSyncPayload({ type: 'cmd', action: 'timer_start', seconds: 300, label: '', preset: 5 });
    });
  }
  if (btnRemoteTimer10) {
    btnRemoteTimer10.addEventListener('click', function() {
      sendSyncPayload({ type: 'cmd', action: 'timer_start', seconds: 600, label: '', preset: 10 });
    });
  }
  if (btnRemoteTimerCustom) {
    btnRemoteTimerCustom.addEventListener('click', openTimerCustomModal);
  }
  if (btnRemoteTimerToggle) {
    btnRemoteTimerToggle.addEventListener('click', function() {
      sendSyncPayload({ type: 'cmd', action: 'timer_toggle' });
    });
  }
  if (btnRemoteTimerReset) {
    btnRemoteTimerReset.addEventListener('click', function() {
      sendSyncPayload({ type: 'cmd', action: 'timer_reset' });
    });
  }

  // Modal Personalizar Temporizador
  const timerChipPills = document.querySelectorAll('#timer-quick-chips .filter-pill');
  timerChipPills.forEach(function(chip) {
    chip.addEventListener('click', function() {
      timerChipPills.forEach(function(c) { c.classList.remove('active'); });
      chip.classList.add('active');
      const m = parseInt(chip.getAttribute('data-mins'), 10) || 1;
      if (inputTimerMins) inputTimerMins.value = String(m);
      if (inputTimerSecs) inputTimerSecs.value = '0';
    });
  });

  function stepInputValue(inputEl, delta, minVal, maxVal, wrap) {
    if (!inputEl) return;
    let cur = parseInt(inputEl.value, 10);
    if (isNaN(cur)) cur = 0;
    let next = cur + delta;
    if (wrap) {
      if (next > maxVal) next = minVal;
      if (next < minVal) next = maxVal;
    } else {
      if (next > maxVal) next = maxVal;
      if (next < minVal) next = minVal;
    }
    inputEl.value = String(next);
  }

  const btnTimerMinDown = document.getElementById('btn-timer-min-down');
  const btnTimerMinUp = document.getElementById('btn-timer-min-up');
  const btnTimerSecDown = document.getElementById('btn-timer-sec-down');
  const btnTimerSecUp = document.getElementById('btn-timer-sec-up');

  if (btnTimerMinDown) btnTimerMinDown.addEventListener('click', function() { stepInputValue(inputTimerMins, -1, 0, 999, false); });
  if (btnTimerMinUp) btnTimerMinUp.addEventListener('click', function() { stepInputValue(inputTimerMins, 1, 0, 999, false); });
  if (btnTimerSecDown) btnTimerSecDown.addEventListener('click', function() { stepInputValue(inputTimerSecs, -5, 0, 55, true); });
  if (btnTimerSecUp) btnTimerSecUp.addEventListener('click', function() { stepInputValue(inputTimerSecs, 5, 0, 55, true); });

  if (btnTimerCustomStart) {
    btnTimerCustomStart.addEventListener('click', function() {
      const m = Math.max(0, parseInt(inputTimerMins ? inputTimerMins.value : '0', 10) || 0);
      const s = Math.max(0, Math.min(59, parseInt(inputTimerSecs ? inputTimerSecs.value : '0', 10) || 0));
      const total = m * 60 + s;
      if (total <= 0) return;
      const lbl = inputTimerLabel ? String(inputTimerLabel.value || '').trim() : '';
      if (modalTimer) modalTimer.style.display = 'none';

      if (isRemoteMode) {
        sendSyncPayload({ type: 'cmd', action: 'timer_start', seconds: total, label: lbl, preset: 0 });
      } else {
        startTimer(total, lbl, 0);
      }
    });
  }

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

  function fetchJfQueueForRemoteCommand(contextType, contextId, fallbackTrack, startTrackId, forceShuffle) {
    if (!jfAuth || !jfAuth.token || !jfAuth.userId) return;
    const uid = encodeURIComponent(jfAuth.userId);
    let path = '/Users/' + uid + '/Items?IncludeItemTypes=Audio&Recursive=true&SortBy=SortName&Limit=80';
    if (contextType === 'album' && contextId) {
      path = '/Users/' + uid + '/Items?ParentId=' + encodeURIComponent(contextId) + '&IncludeItemTypes=Audio&Recursive=true&SortBy=ParentIndexNumber,IndexNumber,SortName&Limit=200';
    } else if (contextType === 'playlist' && contextId) {
      path = '/Playlists/' + encodeURIComponent(contextId) + '/Items?UserId=' + uid + '&Limit=200';
    }

    jfApiFetch(path)
      .then(function(data) {
        const raw = (data && Array.isArray(data.Items)) ? data.Items : [];
        const tracks = raw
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

  function publishState() {
    if (isRemoteMode) return;
    const isDrive = audioMode === 'drive' && Boolean(currentDriveTrack);
    const isJf = audioMode === 'jellyfin' && Boolean(currentJfTrack);
    let sName = currentStation.name;
    let sSub = currentStation.dial + ' · ' + currentStation.sub;
    if (isDrive) {
      sName = currentDriveTrack.title;
      sSub = getDriveSubtitle();
    } else if (isJf) {
      sName = currentJfTrack.name;
      sSub = getJfTrackSubtitle();
    }

    sendSyncPayload({
      type: 'state',
      audioMode: audioMode,
      stationId: currentStationId,
      stationName: sName,
      stationSub: sSub,
      driveTrackId: currentDriveTrack ? currentDriveTrack.id : '',
      drivePlaylistId: activeDrivePlaylistId,
      driveShuffle: driveShuffle,
      hasDriveConfig: Boolean(driveConfig.folderId && driveConfig.apiKey),
      jfTrackId: currentJfTrack ? currentJfTrack.id : '',
      jfShuffle: jfShuffle,
      hasJfAuth: Boolean(jfAuth && jfAuth.token && jfAuth.serverUrl),
      recentIds: recentIds,
      isPlaying: isPlaying,
      status: lastStatusText,
      devices: getDevicesStateMap(),
      timer: {
        st: timerState.status,
        rem: getLiveTimerRemainingSec(),
        end: timerState.endAt,
        lbl: timerState.label,
        pre: timerState.activePreset
      }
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
    } else if (msg.action === 'get_jf_auth') {
      if (jfAuth && jfAuth.token && jfAuth.serverUrl) {
        sendSyncPayload({ type: 'jf_auth', auth: jfAuth });
      }
    } else if (msg.action === 'set_jf_auth' && msg.auth && msg.auth.token) {
      saveJfAuth(msg.auth);
      publishState();
    } else if (msg.action === 'jf_play_track' && msg.trackId) {
      const fbTrack = {
        id: msg.trackId,
        name: msg.title || 'Canción Jellyfin',
        artist: msg.artist || 'Jellyfin',
        album: msg.album || '',
        albumId: msg.albumId || msg.trackId,
        runTimeTicks: msg.runTimeTicks || 0
      };
      fetchJfQueueForRemoteCommand(msg.contextType || 'songs', msg.contextId || '', fbTrack, msg.trackId, jfShuffle);
    } else if (msg.action === 'jf_play_playlist') {
      const shuf = typeof msg.shuffle === 'boolean' ? msg.shuffle : jfShuffle;
      fetchJfQueueForRemoteCommand(msg.contextType || 'songs', msg.contextId || '', null, null, shuf);
    } else if (msg.action === 'jf_play_video' && msg.itemId) {
      if (jfAuth && jfAuth.token && jfAuth.userId) {
        jfApiFetch('/Users/' + encodeURIComponent(jfAuth.userId) + '/Items/' + encodeURIComponent(msg.itemId))
          .then(function(item) {
            if (item) openJfVideoPlayer(item);
          })
          .catch(function() {});
      }
    } else if (msg.action === 'jf_next') {
      playNextJfTrack(true);
    } else if (msg.action === 'jf_prev') {
      playPrevJfTrack(true);
    } else if (msg.action === 'jf_toggle_shuffle') {
      toggleJfShuffleState();
    } else if (msg.action === 'play_station' && msg.stationId) {
      if (selectStationById(msg.stationId, true)) {
        startStream(true);
      }
    } else if (msg.action === 'toggle_play') {
      if (isPlaying) {
        if (audioMode === 'drive') {
          pauseDriveStream();
        } else if (audioMode === 'jellyfin') {
          pauseJfAudioStream();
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
      } else if (audioMode === 'jellyfin') {
        pauseJfAudioStream();
      } else {
        stopStream();
      }
    } else if (msg.action === 'toggle_device' && msg.deviceId) {
      const currentMap = getDevicesStateMap();
      setDeviceState(msg.deviceId, !currentMap[msg.deviceId]);
      publishState();
    } else if (msg.action === 'reload') {
      window.location.reload(true);
    } else if (msg.action === 'timer_start' && msg.seconds > 0) {
      startTimer(msg.seconds, msg.label || '', msg.preset || 0);
    } else if (msg.action === 'timer_toggle') {
      toggleTimerPause();
    } else if (msg.action === 'timer_reset') {
      resetTimer();
    }
  }

  const elDashboardView = document.getElementById('dashboard-view');
  const elRemoteView = document.getElementById('remote-view');
  const elRemoteRoomLabel = document.getElementById('remote-room-label');
  const elRemoteTrackTitle = document.getElementById('remote-track-title');
  const elRemoteTrackStatus = document.getElementById('remote-track-status');
  const elRemotePlayBtn = document.getElementById('remote-btn-play');
  const elRemotePlayLabel = document.getElementById('remote-play-label');
  const remoteDeviceTiles = document.querySelectorAll('.remote-device[data-device]');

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
  let remoteHostAudioMode = 'radio';

  function updateRemoteTransportButtons() {
    const showSkip = remoteHostAudioMode === 'drive' || remoteHostAudioMode === 'jellyfin';
    if (elRemotePrevBtn) elRemotePrevBtn.style.display = showSkip ? 'inline-block' : 'none';
    if (elRemoteNextBtn) elRemoteNextBtn.style.display = showSkip ? 'inline-block' : 'none';
    if (elRemoteShuffleBtn) {
      elRemoteShuffleBtn.style.display = showSkip ? 'block' : 'none';
      const isShuf = remoteHostAudioMode === 'jellyfin' ? jfShuffle : driveShuffle;
      elRemoteShuffleBtn.textContent = isShuf ? '🔀 Aleatorio: Activado' : '🔀 Aleatorio: Desactivado';
      if (isShuf) {
        elRemoteShuffleBtn.classList.add('active');
      } else {
        elRemoteShuffleBtn.classList.remove('active');
      }
    }
  }

  function applyStateToRemoteUI(state) {
    if (!state) return;
    remoteHostAudioMode = state.audioMode || 'radio';
    const isDrive = remoteHostAudioMode === 'drive';
    const isJf = remoteHostAudioMode === 'jellyfin';

    if (typeof state.driveShuffle === 'boolean') {
      driveShuffle = state.driveShuffle;
      updateShuffleButtonsUI();
    }
    if (typeof state.jfShuffle === 'boolean') {
      jfShuffle = state.jfShuffle;
    }
    updateRemoteTransportButtons();

    if (state.driveTrackId && driveTracksMap[state.driveTrackId]) {
      currentDriveTrack = driveTracksMap[state.driveTrackId];
    }
    if (state.hasDriveConfig && (!driveConfig.folderId || !driveConfig.apiKey)) {
      sendSyncPayload({ type: 'cmd', action: 'get_drive_config' });
    }
    if (state.hasJfAuth && (!jfAuth || !jfAuth.token) && !hasRequestedJfAuth) {
      hasRequestedJfAuth = true;
      sendSyncPayload({ type: 'cmd', action: 'get_jf_auth' });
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

    renderRemoteRecents(recentIds, (isDrive || isJf) ? '' : currentStationId);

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

    if (state.timer) {
      timerState = {
        status: state.timer.st || 'idle',
        totalSec: state.timer.rem || 0,
        remainingSec: state.timer.rem || 0,
        endAt: state.timer.end || 0,
        label: state.timer.lbl || '',
        activePreset: state.timer.pre || 0
      };
      renderTimerUI();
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
        } else if (isRemoteMode && msg.type === 'jf_auth' && msg.auth && msg.auth.token) {
          saveJfAuth(msg.auth);
          if (modalJellyfin && modalJellyfin.style.display === 'flex' && jfLoadedItems.length === 0) {
            loadJfCurrentView(0, false);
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

  [modalRadios, modalBluetooth, modalConnect, modalDrive, modalJellyfin, modalTimer].forEach(function(modal) {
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
      const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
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

  if (isRemoteMode) {
    enterRemoteMode(activeRoomId);
  } else {
    connectSync();
  }

})();
