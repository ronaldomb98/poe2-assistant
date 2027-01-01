# PoE2 Assistant Workspace

Asistente reutilizable de **Path of Exile 2 (PoE2)** construido para Antigravity. Separa por completo el **motor genérico** (versionado en Git) de tus **datos personales** (cuenta, personajes, equipo, currency y resúmenes en `profiles/`, siempre ignorados por Git).

Sirve para:
- Usar hoy con tu personaje principal y cambiar luego a cualquier otro personaje o build sin tocar código ni skills.
- Clonar el repositorio y empezar a usarlo desde cero en cualquier cuenta (**PS5**, **Xbox** o **PC**).
- Mantener sincronizado un **Gem de Gemini** en el celular para evaluar drops frente a la TV con cámara o Gemini Live.

---

## Arquitectura: Motor genérico vs Datos locales

| Ruta | En Git | Propósito |
| --- | --- | --- |
| `AGENTS.md` | Sí | Reglas siempre activas (ToS de GGG, confirmación obligatoria, lectura de perfil activo, consola/Instant Buyout, privacidad). |
| `.agents/skills/*/SKILL.md` | Sí | 5 flujos reutilizables para cualquier jugador, liga o build. |
| `.agents/mcp_config.json` | Sí | Referencia portable del MCP `sergeyklay/poe2-mcp-server`. |
| `scripts/setup-mcp.sh` | Sí | Clona, compila y te muestra la configuración lista para `~/.gemini/config/mcp_config.json`. |
| `templates/` | Sí | Plantilla YAML de perfil (`profile.example.yaml`) e instrucciones para Gemini Gem (`gemini-gem-instructions.md`). |
| `profiles/*` | **No** (`.gitignore`) | Tus perfiles reales (`active.yaml`, `<slug>.yaml` y `<slug>-gemini-gem.md`). Solo `profiles/.gitkeep` entra en Git. |
| `tools/poe2-mcp-server/` | **No** (`.gitignore`) | Instalación y compilación local del servidor MCP. |

---

## Skills incluidas

1. **`poe2-onboarding`**: da de alta a un jugador nuevo, agrega un personaje/build o cambia el perfil activo en `profiles/active.yaml`.
2. **`poe2-build-audit`**: refresca el equipo desde `pathofexile2.com/my-account/characters/<id>` (o texto copiado con `Ctrl+C`), compara contra la fase objetivo, revisa trampas de sinergia/requisitos y prioriza mejoras.
3. **`poe2-trade-shopper`**: convierte currency con tasas en vivo (`poe2scout` / `poe.ninja` vía MCP o web), busca en `pathofexile2.com/trade` respetando plataforma y nivel, y propone compras sin tocar tus reservas ni ejecutar `Secure Item` / `Whisper`.
4. **`poe2-build-sync`**: prepara y sube archivos `.build` a `https://pathofexile2.com/my-account/builds/upload` y sincroniza `Item Filters` en `my-account/item-filters` sin borrar builds previas.
5. **`poe2-gem-export`**: genera `profiles/<slug>-gemini-gem.md` listo para subir al conocimiento de un Gem en Gemini.

---

## Onboarding en 2 minutos (usuario nuevo)

1. **Clona el repositorio**:
   ```bash
   git clone <url-de-tu-repo>
   cd <nombre-del-repo>
   ```
2. **Crea tu perfil local** (ignorado automáticamente por Git):
   - Opción rápida: copia `templates/profile.example.yaml` a `profiles/mi-build.yaml`, completa tus datos y crea `profiles/active.yaml`:
     ```yaml
     active_profile: profiles/mi-build.yaml
     gem_export: profiles/mi-build-gemini-gem.md
     ```
   - Opción guiada: abre el workspace en Antigravity y pide *"Haz onboarding de mi personaje de PoE2"*. Se activará la skill `poe2-onboarding`.
3. **(Opcional) Instala el servidor MCP de datos en vivo**: mira la sección siguiente.
4. **Verifica privacidad antes de cualquier commit**:
   ```bash
   git status --ignored -s
   ```
   Confirma que todos tus archivos en `profiles/` (excepto `profiles/.gitkeep`) aparezcan como ignorados (`!!`).

---

## Instalación del MCP (`sergeyklay/poe2-mcp-server`)

El repositorio [`sergeyklay/poe2-mcp-server`](https://github.com/sergeyklay/poe2-mcp-server) no está publicado en npm (`"private": true`), requiere **Node.js >= 22** y se ejecuta localmente compilando `dist/index.js`.

1. Ejecuta el script de instalación incluido:
   ```bash
   ./scripts/setup-mcp.sh
   ```
   Esto clona el repo en `tools/poe2-mcp-server/` (ignorado por Git), instala dependencias y corre `npm run build`.
2. **Actívalo en Antigravity**:
   - `.agents/mcp_config.json` queda en el repo como configuración de referencia portable.
   - Antigravity carga servidores MCP activos desde `~/.gemini/config/mcp_config.json` (global) o desde un plugin. Copia el bloque JSON con la ruta absoluta que imprime `./scripts/setup-mcp.sh` dentro de tu `~/.gemini/config/mcp_config.json` y reinicia/recarga los MCP Servers.
   - El servidor ofrece herramientas como `poe2_currency_prices`, `poe2_currency_check`, `poe2_item_price`, `poe2_wiki_search`, `poe2_wiki_page`, `poe2_db_lookup`, `poe2_pob_decode`, `poe2_pob_compare` y `poe2_parse_item`.

> **Nota de ligas**: no es necesario fijar `--league` en `mcp_config.json`. Las skills indican siempre pasar la liga desde tu `profiles/<slug>.yaml` activo.

---

## Uso en PS5 / Xbox / PC

- **PS5 y Xbox (consolas)**:
  - Las reglas de `AGENTS.md` priorizan siempre **Instant Buyout / Merchant Tabs** en el Trade oficial y filtran por `Required Level <= nivel actual`.
  - Usa `poe2-build-sync` para subir archivos `.build` a `https://pathofexile2.com/my-account/builds/upload` y abrirlos desde el Build Planner dentro del juego, así como para seguir `Item Filters` oficiales.
- **PC**:
  - Puedes usar tanto Instant Buyout como Trade estándar (según configures `player.trade_preferences` en tu perfil) y pegar texto copiado de ítems (`Ctrl+C`) para analizarlos con `poe2_parse_item`.
- **Limitación oficial de la web**: `pathofexile2.com/my-account/characters/<id>` no muestra stash, mochila, gemas engarzadas ni árbol pasivo. El asistente nunca inventa esos datos.

---

## Cómo cambiar de personaje o build

No necesitas editar reglas ni skills:

1. Si el otro personaje ya tiene su YAML en `profiles/`, edita `profiles/active.yaml` para apuntar al nuevo archivo y su exportación de Gem:
   ```yaml
   active_profile: profiles/<nuevo-slug>.yaml
   gem_export: profiles/<nuevo-slug>-gemini-gem.md
   ```
2. Si es un personaje o build nueva, pide *"Agrega un nuevo personaje/build con `poe2-onboarding`"*.

---

## Configurar el Gem de Gemini en el celular

1. Genera o actualiza tu resumen compacto ejecutando la skill `poe2-gem-export` (crea `profiles/<slug>-gemini-gem.md`).
2. En **Gemini** (web o app), crea un nuevo **Gem**.
3. Copia el texto de [`templates/gemini-gem-instructions.md`](templates/gemini-gem-instructions.md) y pégalo en **Instrucciones**.
4. En **Conocimiento (Knowledge)**, sube tu archivo local `profiles/<slug>-gemini-gem.md`.
5. Cuando subas de nivel o cambies equipo importante, vuelve a correr `poe2-gem-export` y reemplaza el archivo adjunto en el Gem.

---

## Privacidad, seguridad y ToS

- **ToS de GGG**: este workspace prohíbe automatizar inputs de gameplay, macros o lectura de memoria.
- **Compras y borrados**: nunca se ejecuta `Secure Item`, `Whisper` ni se borran builds o filtros sin tu confirmación explícita.
- **Cero datos filtrados**: cuentas, nombres de personajes, currency y enlaces personales viven únicamente en `profiles/`, excluido por `.gitignore`.
