---
name: poe2-setup
description: >-
  Use this skill for first-time setup after cloning the repository: verifying Node.js,
  installing and configuring the local poe2-mcp workspace plugin, guiding interactive
  login to pathofexile2.com, selecting a character from the account list, reading the
  build guide URL, and creating the initial profile in profiles/.
---

# PoE2 Setup (Configuración Inicial Guiada)

Configura el workspace completo desde cero después de clonar el repositorio, sin editar archivos manualmente ni exponer contraseñas.

## Pasos

1. **Verificar requisitos e instalar el plugin local del MCP**:
   - Comprueba `node -v` (debe ser `>= 22`) y `git --version`.
   - Si no existen `tools/poe2-mcp-server/dist/index.js` o `.agents/plugins/poe2-mcp/mcp_config.json`, ejecuta:
     ```bash
     node scripts/setup-mcp.mjs
     ```
   - Esto clona y compila `sergeyklay/poe2-mcp-server` localmente y genera `.agents/plugins/poe2-mcp/mcp_config.json` (ignorado por Git) únicamente para este repo.
   - Si el usuario necesita revisar o habilitar el plugin, enlázalo como `[PoE2 MCP Server](customization://poe2-mcp)` y recuerda que si las herramientas `poe2_*` aún no aparecen, basta recargar o reiniciar Antigravity.

2. **Iniciar sesión en Path of Exile 2 (sin compartir contraseñas)**:
   - Usa el subagente `browser` para abrir `https://pathofexile2.com/my-account/characters`.
   - Si la página redirige al login o muestra un CAPTCHA / verificación humana, detente y pide al usuario que inicie sesión directamente en la pestaña visible del navegador (PSN / Xbox / Steam / cuenta GGG), luego reanuda el mismo subagente.
   - **Prohibido**: nunca pidas contraseñas, tokens ni cookies de sesión por el chat, ni intentes saltarte verificaciones de seguridad.

3. **Listar y seleccionar personaje de la cuenta**:
   - Una vez autenticado, lee el nombre de cuenta (ej. `usuario#0000`) y la lista de personajes en `https://pathofexile2.com/my-account/characters` (nombre, nivel, clase/ascendencia, liga y URL `/my-account/characters/<id>`).
   - Muestra la lista al usuario y pídele elegir cuál será su personaje activo (los demás se guardarán en `character.other_characters`).
   - Abre la vista del personaje elegido para registrar su equipo equipado actual.
   - Recuerda explícitamente que la web oficial no expone stash, mochila, gemas engarzadas ni árbol pasivo.

4. **Pedir datos de la plataforma, build y currency**:
   - Pregunta solo lo que no se haya podido inferir:
     - Plataforma: `PS5`, `Xbox` o `PC`.
     - URL de la guía objetivo (Mobalytics, Maxroll, `pobb.in`, `poe.ninja/poe2/pob` o similar) y nombre de la fase objetivo.
     - URL opcional de `My Builds` (`https://pathofexile2.com/build/<id>`).
     - Currency actual y reglas de reserva (ej. cuántos Divines mantener intactos).
   - Lee la guía objetivo (vía navegador/web o `poe2_pob_decode` si aplica) para extraer weapon sets, ítems clave, prioridades de stats y trampas de sinergia.

5. **Crear el primer perfil y exportación opcional para móvil**:
   - Siguiendo [profile.example.yaml](../../../templates/profile.example.yaml), crea `profiles/<slug>.yaml` y crea `profiles/active.yaml`:
     ```yaml
     active_profile: profiles/<slug>.yaml
     gem_export: profiles/<slug>-gemini-gem.md
     ```
   - Pregunta al usuario si desea generar de una vez `profiles/<slug>-gemini-gem.md` para su Gem de Gemini (ejecutando los pasos de `poe2-gem-export`).

6. **Verificar privacidad y dejar listo el workspace**:
   - Ejecuta `git status --ignored -s` y confirma que `profiles/*` (excepto `profiles/.gitkeep`), `tools/` y `.agents/plugins/poe2-mcp/mcp_config.json` aparezcan ignorados (`!!`).
   - Confirma al usuario que ya puede usar `poe2-build-audit`, `poe2-trade-shopper`, `poe2-build-sync`, `poe2-gem-export` y `poe2-onboarding` (para agregar o cambiar personajes después).
