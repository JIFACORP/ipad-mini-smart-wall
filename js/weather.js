// SMART WALL · CLIMA APPLE WEATHER (TEMUCO · HOY + MAÑANA + CACHÉ OFFLINE)
// Compatible con Safari iOS 12.5.7

(function(global) {
  'use strict';

  var SmartWall = global.SmartWall = global.SmartWall || {};

  var LAT_TEMUCO = -38.7397;
  var LON_TEMUCO = -72.5986;
  var CACHE_KEY = 'smartwall_weather_cache_v1';
  var REFRESH_INTERVAL_MS = 15 * 60 * 1000;

  var isRemoteGetter = function() { return false; };
  var retryTimeout = null;
  var retryCount = 0;
  var periodicTimer = null;

  var elWidgetWeather = null;
  var elTemp = null;
  var elApparent = null;
  var elDesc = null;
  var elHumidity = null;
  var elWind = null;
  var elMinMax = null;
  var elIcon = null;
  var elForecast = null;

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatHourMinute(ts) {
    if (!ts) return '';
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function getAppleWeatherIcon(code, isDay, size) {
    var s = size || 64;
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
      var label = code <= 55 ? 'Llovizna' : (code >= 63 || code >= 81 ? 'Lluvia' : 'Lluvia débil');
      return {
        text: label,
        svg: '<svg viewBox="0 0 64 64" width="' + s + '" height="' + s + '" fill="none">' +
          '<path d="M46 39H20a9.5 9.5 0 0 1-1.4-18.8A13 13 0 0 1 45 23a8 8 0 0 1 1 16z" fill="#cbd5e1"/>' +
          '<path d="M22 45l-2 7M31 45l-2 7M40 45l-2 7" stroke="#64d2ff" stroke-width="3.5" stroke-linecap="round"/>' +
          '</svg>'
      };
    } else if (code >= 71 && code <= 77) {
      return {
        text: 'Nieve / Aguanieve',
        svg: '<svg viewBox="0 0 64 64" width="' + s + '" height="' + s + '" fill="none">' +
          '<path d="M46 39H20a9.5 9.5 0 0 1-1.4-18.8A13 13 0 0 1 45 23a8 8 0 0 1 1 16z" fill="#e2e8f0"/>' +
          '<circle cx="22" cy="48" r="2.5" fill="#ffffff"/><circle cx="32" cy="50" r="2.5" fill="#ffffff"/><circle cx="42" cy="48" r="2.5" fill="#ffffff"/>' +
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

  function loadCachedWeather() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.data && parsed.data.current) {
        return parsed;
      }
    } catch (e) {}
    return null;
  }

  function saveCachedWeather(data) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        data: data,
        savedAt: Date.now()
      }));
    } catch (e) {}
  }

  function renderWeatherData(data, isOfflineFallback, savedAt) {
    if (!data || !data.current || !elWidgetWeather) return;

    var current = data.current;
    var daily = data.daily;

    if (current.is_day === 1) {
      elWidgetWeather.classList.add('daytime');
    } else {
      elWidgetWeather.classList.remove('daytime');
    }

    if (elTemp) elTemp.textContent = Math.round(current.temperature_2m);
    if (elApparent) elApparent.textContent = Math.round(current.apparent_temperature) + '°';
    if (elHumidity) elHumidity.textContent = Math.round(current.relative_humidity_2m) + '%';
    if (elWind) elWind.textContent = Math.round(current.wind_speed_10m) + ' km/h';

    if (daily && daily.temperature_2m_min && daily.temperature_2m_max && elMinMax) {
      var minToday = Math.round(daily.temperature_2m_min[0]);
      var maxToday = Math.round(daily.temperature_2m_max[0]);
      var timeTag = (isOfflineFallback && savedAt) ? (' · Caché ' + formatHourMinute(savedAt)) : '';
      elMinMax.textContent = 'Máx ' + maxToday + '° · Mín ' + minToday + '°' + timeTag;
    }

    var currentInfo = getAppleWeatherIcon(current.weather_code, current.is_day === 1, 64);
    if (elDesc) elDesc.textContent = currentInfo.text;
    if (elIcon) elIcon.innerHTML = currentInfo.svg;

    if (daily && daily.time && daily.time.length > 1 && elForecast) {
      var dayCode = daily.weather_code[1];
      var dayInfo = getAppleWeatherIcon(dayCode, true, 48);
      var dayMax = Math.round(daily.temperature_2m_max[1]);
      var dayMin = Math.round(daily.temperature_2m_min[1]);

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
  }

  function clearRetryTimeout() {
    if (retryTimeout) {
      clearTimeout(retryTimeout);
      retryTimeout = null;
    }
  }

  function scheduleWeatherRetry() {
    clearRetryTimeout();
    var delays = [45 * 1000, 120 * 1000, 300 * 1000];
    var delay = delays[Math.min(retryCount, delays.length - 1)];
    retryCount++;
    retryTimeout = setTimeout(function() {
      retryTimeout = null;
      fetchWeather();
    }, delay);
  }

  function fetchWeather() {
    if (isRemoteGetter()) return;
    clearRetryTimeout();

    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + LAT_TEMUCO +
      '&longitude=' + LON_TEMUCO +
      '&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m' +
      '&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=2&timezone=America%2FSantiago';

    fetch(url)
      .then(function(res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function(data) {
        if (!data || !data.current) throw new Error('Respuesta sin datos');
        retryCount = 0;
        saveCachedWeather(data);
        renderWeatherData(data, false, Date.now());
      })
      .catch(function(err) {
        console.error('Clima error:', err);
        var cached = loadCachedWeather();
        if (cached) {
          renderWeatherData(cached.data, true, cached.savedAt);
        } else if (elDesc) {
          elDesc.textContent = 'Sin conexión · Reintentando';
        }
        scheduleWeatherRetry();
      });
  }

  function init(opts) {
    var options = opts || {};
    if (typeof options.isRemoteMode === 'function') {
      isRemoteGetter = options.isRemoteMode;
    }

    elWidgetWeather = document.getElementById('widget-weather');
    elTemp = document.getElementById('weather-temp');
    elApparent = document.getElementById('weather-apparent');
    elDesc = document.getElementById('weather-desc');
    elHumidity = document.getElementById('weather-humidity');
    elWind = document.getElementById('weather-wind');
    elMinMax = document.getElementById('weather-minmax');
    elIcon = document.getElementById('weather-icon');
    elForecast = document.getElementById('weather-forecast');

    var cached = loadCachedWeather();
    if (cached && !isRemoteGetter()) {
      renderWeatherData(cached.data, false, cached.savedAt);
    }

    fetchWeather();

    if (periodicTimer) clearInterval(periodicTimer);
    periodicTimer = setInterval(fetchWeather, REFRESH_INTERVAL_MS);

    global.addEventListener('online', function() {
      retryCount = 0;
      fetchWeather();
    });
  }

  SmartWall.Weather = {
    init: init,
    fetchWeather: fetchWeather
  };
})(window);
