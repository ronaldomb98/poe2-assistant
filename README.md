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
| `.agents/plugins/poe2-mcp/plugin.json` | Sí | Plugin de workspace que activa el MCP únicamente dentro de este repositorio. |
| `scripts/setup-mcp.mjs` | Sí | Script multiplataforma (macOS/Windows/Linux) que clona, compila y genera el `mcp_config.json` local del plugin. |
| `templates/` | Sí | Plantilla YAML de perfil (`profile.example.yaml`), ejemplo portable de MCP (`mcp_config.example.json`) e instrucciones para Gemini Gem (`gemini-gem-instructions.md`). |
| `profiles/*` | **No** (`.gitignore`) | Tus perfiles reales (`active.yaml`, `<slug>.yaml` y `<slug>-gemini-gem.md`). Solo `profiles/.gitkeep` entra en Git. |
| `tools/poe2-mcp-server/` | **No** (`.gitignore`) | Instalación y compilación local del servidor MCP. |
| `.agents/plugins/poe2-mcp/mcp_config.json` | **No** (`.gitignore`) | Configuración local generada con la ruta absoluta de tu máquina. |

---

## Solo escribe lo que necesitas (sin comandos)

No necesitas memorizar nombres de skills. Abre este workspace en Antigravity y pide las cosas en lenguaje natural:

| Qué dices | Qué hace automáticamente |
| --- | --- |
| *"Acabo de clonar el repo, configura mi cuenta"* | Instala el plugin local del MCP, abre login en PoE2, lista tus personajes y crea tu perfil (`poe2-setup`). |
| *"Revisa mi personaje y dime qué cambiar primero"* | Audita tu equipo equipado frente a tu build y detecta trampas o huecos (`poe2-build-audit`). |
| *"Tengo 50 Ex y 5 Chaos, búscame un escudo en Trade"* | Convierte currency en vivo y busca opciones respetando plataforma y nivel (`poe2-trade-shopper`). |
| *"Sube este `.build` a mi cuenta"* | Carga el archivo en `My Builds` o sincroniza `Item Filters` sin borrar nada (`poe2-build-sync`). |
| *"Actualiza el archivo para mi Gem de Gemini"* | Regenera tu resumen compacto para usar con cámara frente a la TV (`poe2-gem-export`). |
| *"Hoy voy a jugar con mi alt"* | Cambia el perfil activo en `profiles/active.yaml` (`poe2-setup`). |

---

## Skills incluidas

1. **`poe2-setup`**: punto de entrada único: instala el plugin local `poe2-mcp`, guía el login en `pathofexile2.com`, te deja elegir tu personaje desde tu cuenta, lee la guía, crea perfiles y también permite agregar o cambiar el perfil activo en `profiles/active.yaml`.
2. **`poe2-build-audit`**: refresca el equipo desde `pathofexile2.com/my-account/characters/<id>` (o texto copiado con `Ctrl+C`), compara contra la fase objetivo, revisa trampas de sinergia/requisitos y prioriza mejoras.
3. **`poe2-trade-shopper`**: convierte currency con tasas en vivo (`poe2scout` / `poe.ninja` vía MCP o web), busca en `pathofexile2.com/trade` respetando plataforma y nivel, y propone compras sin tocar tus reservas ni ejecutar `Secure Item` / `Whisper`.
4. **`poe2-build-sync`**: prepara y sube archivos `.build` a `https://pathofexile2.com/my-account/builds/upload` y sincroniza `Item Filters` en `my-account/item-filters` sin borrar builds previas.
5. **`poe2-gem-export`**: genera `profiles/<slug>-gemini-gem.md` listo para subir al conocimiento de un Gem en Gemini.

---

## Onboarding en 2 minutos (usuario nuevo)

1. **Clona el repositorio** y ábrelo en Antigravity:
   ```bash
   git clone <url-de-tu-repo>
   cd <nombre-del-repo>
   ```
2. **Ejecuta la configuración guiada**: en el chat de Antigravity escribe *"Ejecuta `poe2-setup`"*. Esa skill:
   - Verifica `Node.js ≥ 22` e instala el plugin local del MCP (`node scripts/setup-mcp.mjs`, solo para este repo).
   - Abre `pathofexile2.com/my-account/characters` para que inicies sesión directamente en el navegador (sin compartir contraseñas).
   - Lista tus personajes para que elijas cuál activar.
   - Pide tu plataforma, URL de build y currency, y crea tu primer perfil local (`profiles/<slug>.yaml` + `profiles/active.yaml`), además de verificar con `git status --ignored -s` que nada personal se suba a Git.
3. **Alternativa manual** (si prefieres llenar archivos sin login guiado): copia `templates/profile.example.yaml` a `profiles/mi-build.yaml`, completa tus datos, crea `profiles/active.yaml` y corre `node scripts/setup-mcp.mjs`.
   ```yaml
   active_profile: profiles/mi-build.yaml
   gem_export: profiles/mi-build-gemini-gem.md
   ```

---

## Instalación del MCP (`sergeyklay/poe2-mcp-server`)

El repositorio [`sergeyklay/poe2-mcp-server`](https://github.com/sergeyklay/poe2-mcp-server) no está publicado en npm (`"private": true`), requiere **Node.js ≥ 22** y se ejecuta localmente compilando `dist/index.js`.

Para dejarlo disponible **solo en este repositorio** (sin tocar `~/.gemini/config/mcp_config.json` global), ejecuta este único comando en **macOS, Windows o Linux**:

```bash
node scripts/setup-mcp.mjs
```

El script:
1. Verifica que tengas **Node.js ≥ 22**.
2. Clona (o actualiza con `git pull`) el servidor en `tools/poe2-mcp-server/` (ignorado por Git), instala dependencias y ejecuta `npm run build`.
3. Genera automáticamente `.agents/plugins/poe2-mcp/mcp_config.json` (ignorado por Git) con la ruta absoluta correcta para tu sistema operativo.

Antigravity descubre el plugin local `.agents/plugins/poe2-mcp/` únicamente cuando abres este workspace. Si las herramientas (`poe2_currency_prices`, `poe2_currency_check`, `poe2_item_price`, `poe2_wiki_search`, `poe2_wiki_page`, `poe2_db_lookup`, `poe2_pob_decode`, `poe2_pob_compare`, `poe2_parse_item`, etc.) no aparecen de inmediato, recarga o reinicia la aplicación.

> **Referencia portable**: `templates/mcp_config.example.json` se mantiene en el repo como ejemplo portable (por si alguna vez prefieres configurarlo manualmente en `~/.gemini/config/mcp_config.json`).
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
2. Si es un personaje o build nueva, pide *"Agrega un nuevo personaje/build con `poe2-setup`"*.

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
