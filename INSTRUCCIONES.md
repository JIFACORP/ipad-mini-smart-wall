# Smart Wall Dashboard · iPad Mini 2
### Pantalla Inteligente para Temuco, Chile (Reloj, Temporizador, Clima, 40 Radios, Drive, Jellyfin y Casa)

Este proyecto convierte tu **iPad Mini 2 (iOS 12.5.7)** en una pantalla de pared moderna y ligera con:
- **Reloj digital StandBy & Temporizador integrado** (5 min, 10 min o personalizado con alarma sonora y protección anti-retención de imagen).
- **Clima de Temuco, Chile** (temperatura actual, sensación térmica, humedad, viento y pronóstico de Hoy y Mañana vía Open-Meteo, con caché offline).
- **40 Radios en Vivo** organizadas por categoría (con reconexión automática y acceso directo a las últimas 3 elegidas).
- **Mi Música (Google Drive)** y **Jellyfin Hub** (música, películas y series optimizadas para Safari iOS 12).
- **Control Remoto Cifrado (Smart Connect)** mediante código QR generado localmente para manejar el iPad desde tu celular o PC.
- **Casa & Modo Noche Real** con atenuación cálida nocturna para habitaciones oscuras.

---

## 🚀 Cómo probarlo en tu iPad Mini 2 ahora mismo

### Paso 1: Iniciar el servidor en tu Mac o PC Linux
Abre una terminal en esta carpeta y ejecuta:
```bash
./iniciar_servidor.sh
```
O simplemente:
```bash
python3 -m http.server 8080
```

### Paso 2: Abrir en el iPad
1. Asegúrate de que el iPad y tu computador estén conectados al **mismo Wi-Fi**.
2. Abre **Safari** en el iPad Mini 2 e ingresa:
   ```text
   http://TU_IP_LOCAL:8080
   ```
   *(El script `iniciar_servidor.sh` detecta y muestra automáticamente tu IP local en macOS y Linux, por ejemplo: `http://192.168.1.85:8080`)*

### Paso 3: Instalar en Pantalla Completa (Estilo App)
1. En Safari, toca el botón **Compartir** (cuadrado con flecha hacia arriba).
2. Toca **"Agregar a pantalla de inicio"**.
3. Se creará el ícono de alta resolución **Smart Wall** (`apple-touch-icon.png`). Ábrelo desde ahí para usarlo **a pantalla completa sin barra de direcciones**.
4. Toca la pantalla 1 vez al abrirla para habilitar el audio remoto en Safari iOS 12.

---

## 📱 Cómo usar el Control Remoto desde tu celular

1. En la barra superior del iPad toca **Control Remoto**.
2. Escanea el **código QR** con la cámara de tu celular (o abre la misma URL e ingresa el código de sala en *Abrir Control aquí*).
3. Podrás cambiar entre las 40 radios, reproducir playlists de Google Drive o películas/música de Jellyfin, controlar el temporizador y activar el **Modo Noche** con cifrado extremo a extremo.

---

## 🌐 Despliegue gratuito 24/7 en la nube

Para que el iPad funcione las 24 horas sin depender de un computador encendido, publica el repositorio completo (incluyendo `index.html`, `style.css`, `app.js`, `apple-touch-icon.png`, `icon.svg` y la carpeta `js/`) en:
- **GitHub Pages** (recomendado, gratis y automático al hacer `git push`).
- **Vercel** o **Netlify**.
