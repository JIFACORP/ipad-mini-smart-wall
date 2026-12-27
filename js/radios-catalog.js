// SMART WALL · CATÁLOGO VERIFICADO DE 40 RADIOS (HTTPS)
// Compatible con Safari iOS 12.5.7 (iPad Mini 2)

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  var RADIO_CATALOG = [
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

  var STATIONS_MAP = {};
  for (var i = 0; i < RADIO_CATALOG.length; i++) {
    STATIONS_MAP[RADIO_CATALOG[i].id] = RADIO_CATALOG[i];
  }

  SmartWall.RADIO_CATALOG = RADIO_CATALOG;
  SmartWall.STATIONS_MAP = STATIONS_MAP;
})(window);
