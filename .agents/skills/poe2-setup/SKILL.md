---
name: poe2-setup
description: >-
  Use this skill as the single entry point for setting up Path of Exile 2 after cloning
  the repository (verifying Node.js, installing the local poe2-mcp workspace plugin,
  guiding interactive login to pathofexile2.com, selecting a character, reading the build
  guide, creating the initial profile), onboarding a new player, adding another
  character/build profile, switching profiles/active.yaml, or when profiles/active.yaml
  is missing.
---

# PoE2 Setup (Inicio, Alta y Cambio de Perfil)

Punto de entrada único del asistente: prepara el entorno tras clonar el repo, da de alta nuevos personajes/builds y cambia el perfil activo sin editar archivos ni código.

## Pasos

1. **Detectar el modo (cambio rápido vs alta / setup inicial)**:
   - Revisa `profiles/` y `profiles/active.yaml`.
   - **Cambio rápido de perfil existente**: si el usuario solo quiere activar otro perfil ya guardado en `profiles/`, actualiza `profiles/active.yaml` (`active_profile` y `gem_export`), verifica con `git status --ignored -s` y termina sin repetir instalación ni login.

2. **Verificar requisitos e instalar el plugin local del MCP (si falta)**:
   - Si ya existen `tools/poe2-mcp-server/dist/index.js` y `.agents/plugins/poe2-mcp/mcp_config.json`, salta directo al siguiente paso (solo ofrece actualizarlo si el usuario lo pide).
   - Si faltan, verifica `node -v` (debe ser `>= 22`) y `git --version`, y ejecuta:
     ```bash
     node scripts/setup-mcp.mjs
     ```
   - Esto clona y compila `sergeyklay/poe2-mcp-server` localmente y genera `.agents/plugins/poe2-mcp/mcp_config.json` (ignorado por Git) solo para este workspace.
   - Si el usuario necesita revisar o habilitar el plugin, enlázalo como `[PoE2 MCP Server](customization://poe2-mcp)` y recuerda recargar o reiniciar Antigravity si las herramientas `poe2_*` aún no aparecen.

3. **Iniciar sesión en Path of Exile 2 (sin compartir contraseñas)**:
   - Usa el subagente `browser` para abrir `https://pathofexile2.com/my-account/characters`.
   - Si la página redirige al login o muestra un CAPTCHA / verificación humana, detente y pide al usuario que inicie sesión directamente en la pestaña visible del navegador (PSN / Xbox / Steam / cuenta GGG); luego reanuda el mismo subagente.
   - **Regla de subagentes**: usa máximo **1 instancia simultánea** de `browser` contra `pathofexile2.com` (evita rate-limits HTTP 429 o CAPTCHAs de GGG). Si necesitas leer una guía extensa o wiki al mismo tiempo que `browser` inspecciona el personaje, lanza un subagente `research` en paralelo.
   - **Prohibido**: nunca pidas contraseñas, tokens ni cookies de sesión por el chat, ni intentes saltarte verificaciones de seguridad.

4. **Listar y seleccionar personaje de la cuenta**:
   - Una vez autenticado, lee el nombre de cuenta (ej. `usuario#0000`) y la lista de personajes en `https://pathofexile2.com/my-account/characters` (nombre, nivel, clase/ascendencia, liga y URL `/my-account/characters/<id>`).
   - Muestra los personajes y pide al usuario elegir cuál configurar o activar (guardando los demás en `character.other_characters`), o usa directamente el personaje/URL que ya indicó.
   - Abre la vista del personaje elegido para registrar su equipo equipado actual.
   - Recuerda explícitamente que la web oficial no expone stash, mochila, gemas engarzadas ni árbol pasivo.

5. **Pedir datos de plataforma, build y currency**:
   - Pregunta solo lo que no se haya podido inferir:
     - Plataforma: `PS5`, `Xbox` o `PC`.
     - URL opcional de la guía objetivo (Mobalytics, Maxroll, `pobb.in`, `poe.ninja/poe2/pob` o similar) y nombre de la fase objetivo. Si el jugador sigue una build propia sin guía externa, pide su skill principal, defensas objetivo y estilo de juego.
     - URL opcional de `My Builds` (`https://pathofexile2.com/build/<id>`).
     - Currency actual y reglas de reserva (ej. cuántos Divines mantener intactos).
   - Lee la guía objetivo (vía navegador/web o `poe2_pob_decode` si aplica) para extraer weapon sets, ítems clave, prioridades de stats y trampas de sinergia.

6. **Crear/activar el perfil y exportación opcional de Gem**:
   - Siguiendo [profile.example.yaml](../../../templates/profile.example.yaml), crea `profiles/<slug>.yaml` y actualiza `profiles/active.yaml`:
     ```yaml
     active_profile: profiles/<slug>.yaml
     gem_export: profiles/<slug>-gemini-gem.md
     ```
   - Pregunta si desea generar `profiles/<slug>-gemini-gem.md` ahora mediante `poe2-gem-export`.

7. **Verificar privacidad y confirmar**:
   - Ejecuta `git status --ignored -s` y confirma que `profiles/*` (excepto `profiles/.gitkeep`), `tools/` y `.agents/plugins/poe2-mcp/mcp_config.json` aparezcan ignorados (`!!`).
   - Confirma que ya puede usar `poe2-build-audit`, `poe2-trade-shopper`, `poe2-build-sync`, `poe2-gem-export`, o volver a llamar `poe2-setup` para agregar o cambiar personajes.
