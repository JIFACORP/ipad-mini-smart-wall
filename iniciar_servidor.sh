#!/usr/bin/env bash
set -e

detect_local_ip() {
  # macOS
  if command -v ipconfig >/dev/null 2>&1; then
    ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null && return 0
  fi
  # Linux (ip route)
  if command -v ip >/dev/null 2>&1; then
    local lip
    lip=$(ip route get 1.1.1.1 2>/dev/null | awk '{for(i=1;i<=NF;i++) if($i=="src") {print $(i+1); exit}}')
    if [ -n "$lip" ]; then
      echo "$lip"
      return 0
    fi
  fi
  # Linux fallback (hostname -I)
  if command -v hostname >/dev/null 2>&1; then
    local hip
    hip=$(hostname -I 2>/dev/null | awk '{print $1}')
    if [ -n "$hip" ]; then
      echo "$hip"
      return 0
    fi
  fi
  echo "localhost"
}

IP=$(detect_local_ip)
PORT=${1:-8080}

echo "=========================================================="
echo "  🚀 INICIANDO SMART WALL PARA IPAD MINI 2"
echo "=========================================================="
echo ""
echo "  1. Asegúrate de que tu iPad y este equipo estén en la misma red Wi-Fi."
echo "  2. Abre Safari en tu iPad Mini 2 e ingresa:"
echo ""
echo "     👉  http://$IP:$PORT"
echo ""
echo "  3. En Safari del iPad, toca el botón Compartir (cuadrado con flecha hacia arriba)"
echo "     y selecciona: 'Agregar a pantalla de inicio'."
echo "=========================================================="
echo ""
echo "Servidor corriendo en puerto $PORT... Presiona Ctrl + C para detenerlo."
python3 -m http.server "$PORT"
