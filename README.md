# Smart Wall · iPad Mini 2

Pantalla inteligente de pared diseñada específicamente para **iPad Mini 2 (iOS 12.5.7 / Safari)** y optimizada para su resolución 4:3 (`1024×768`) y operación continua 24/7.

## ✨ Características

- **Reloj StandBy & Temporizador Integrado:** Tipografía condensada nativa de iOS sin dependencias externas, micro-desplazamiento periódico anti-retención de pantalla y temporizador integrado (5 min, 10 min y personalizable) con alarma WebAudio e intervalo bajo demanda.
- **Clima Apple Weather (Temuco, Chile):** Condición actual, sensación térmica, humedad, viento y pronóstico de **Hoy y Mañana** vía [Open-Meteo](https://open-meteo.com/), con caché offline en `localStorage` y reconexión rápida automática.
- **40 Radios en Vivo con Auto-Reconexión:** Catálogo curado de 40 emisoras chilenas y temáticas HTTPS (Noticias, Rock, Todos los Tiempos, Pop, Hacer Aseo, Cafetería, Electrónica, Jazz & Blues, Clásica y Navidad), acceso directo a las últimas 3 radios escuchadas y reconexión automática ante microcortes de red.
- **Mi Música · Google Drive:** Reproduce tus archivos `.mp3` / `.m4a` desde una carpeta de Google Drive, organizando subcarpetas como Playlists con modo aleatorio.
- **Jellyfin Hub (Música, Películas y Series):** Explorador integrado con paginación optimizada para 1 GB de RAM, búsqueda, continuación de reproducción, modo Cine y negociación `DeviceProfile` (Directo MP4 / HLS H.264) compatible con Safari iOS 12.
- **Smart Connect Cifrado (Control Remoto):** Controla el iPad desde cualquier celular o computador escaneando un código QR generado **100% localmente en SVG**. Toda la sincronización sobre `ntfy.envs.net` viaja con cifrado autenticado extremo a extremo (SHA-256 CTR + HMAC-SHA256).
- **Casa & Modo Noche Real:** Azulejos accesibles de hogar inteligente con **Modo Noche** que aplica una atenuación cálida real sobre el tablero para no encandilar de noche.

## 🗂️ Arquitectura Modular (Sin Bundler)

```text
├── index.html              # Tablero principal, vista remota móvil y modales
├── style.css               # Sistema de diseño iPadOS (compatible Safari 12, sin flex-gap)
├── app.js                  # Orquestador principal (reloj, audio unificado, casa, sync SSE)
├── apple-touch-icon.png    # Ícono 180×180 PNG para pantalla de inicio en iOS 12
├── icon.svg                # Favicon vectorial
├── js/
│   ├── crypto-sync.js      # Cifrado autenticado E2E (SHA-256 + HMAC) y códigos CSPRNG
│   ├── qr.js               # Generador local de códigos QR ISO/IEC 18004 en SVG
│   ├── radios-catalog.js   # Catálogo verificado de 40 radios HTTPS
│   ├── weather.js          # Clima Open-Meteo con caché local y reintentos
│   ├── timer.js            # Temporizador con alarma WebAudio y 0% CPU en reposo
│   ├── drive.js            # Biblioteca y playlists desde Google Drive
│   └── jellyfin.js         # Cliente multimedia y reproductor de video para iOS 12
└── scripts/
    └── check_radios.js     # Verificador CLI de esquema y salud de los 40 streams
```

## 🚀 Uso en el iPad Mini 2

1. Abre Safari en el iPad e ingresa a la URL publicada en GitHub Pages:
   `https://jifacorp.github.io/ipad-mini-smart-wall/`
2. Toca **Compartir** → **Agregar a pantalla de inicio** para instalar el ícono y abrirlo a pantalla completa sin barras de navegación.
3. En **Ajustes → Pantalla y brillo → Bloqueo automático**, selecciona **Nunca** para mantenerlo encendido en la pared.

## 💻 Desarrollo local y verificación

```bash
# Iniciar servidor local en macOS o Linux (puerto 8080 por defecto)
./iniciar_servidor.sh

# Validar catálogo de 40 radios (esquema offline o streams en vivo)
node scripts/check_radios.js --offline
node scripts/check_radios.js
```
