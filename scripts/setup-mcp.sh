#!/usr/bin/env bash
set -euo pipefail

REPO_URL="https://github.com/sergeyklay/poe2-mcp-server.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "${SCRIPT_DIR}/.." && pwd)"
TARGET_DIR="${ROOT_DIR}/tools/poe2-mcp-server"

if ! command -v node >/dev/null 2>&1; then
  echo "Error: Node.js no está instalado. Instala Node.js >= 22 primero." >&2
  exit 1
fi

NODE_MAJOR="$(node -p "process.versions.node.split('.')[0]")"
if [ "${NODE_MAJOR}" -lt 22 ]; then
  echo "Error: Se requiere Node.js >= 22 (detectado: $(node -v))." >&2
  exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "Error: npm no está instalado." >&2
  exit 1
fi

mkdir -p "${ROOT_DIR}/tools"

if [ -d "${TARGET_DIR}/.git" ]; then
  echo "Actualizando poe2-mcp-server en ${TARGET_DIR}..."
  git -C "${TARGET_DIR}" pull --ff-only
else
  echo "Clonando poe2-mcp-server en ${TARGET_DIR}..."
  git clone "${REPO_URL}" "${TARGET_DIR}"
fi

echo "Instalando dependencias y compilando..."
(
  cd "${TARGET_DIR}"
  npm install
  npm run build
)

ENTRY_PATH="${TARGET_DIR}/dist/index.js"
echo ""
echo "Listo: ${ENTRY_PATH}"
echo "Para activarlo globalmente en Antigravity, agrega este bloque en ~/.gemini/config/mcp_config.json:"
cat <<EOF
{
  "mcpServers": {
    "poe2": {
      "command": "node",
      "args": [
        "${ENTRY_PATH}"
      ]
    }
  }
}
EOF
