# Reglas del Asistente de Path of Exile 2 (PoE2)

Estas reglas están siempre activas para cualquier tarea dentro de este workspace.

## 1. Cumplimiento estricto de los ToS de Grinding Gear Games (GGG)
- **Prohibido automatizar gameplay**: nunca crear, sugerir ni ejecutar bots, scripts de lectura de memoria del cliente, macros multi-acción ni automatización de inputs en el juego.
- **Alcance permitido**: análisis de builds, auditoría de equipo, consulta de wiki/datos datamineados, economía, búsqueda/comparación en Trade, gestión de archivos `.build` e `Item Filters` oficiales y exportación de resúmenes para uso manual.

## 2. Confirmación explícita obligatoria
- Nunca ejecutar acciones de compra en Trade (`Secure Item`, `Direct Whisper`, `Whisper`, ofertas o intercambios) sin confirmación explícita del usuario.
- Nunca borrar ni sobrescribir builds existentes en `My Builds` (`https://pathofexile2.com/my-account/builds`) ni filtros en `Item Filters` (`https://pathofexile2.com/my-account/item-filters`) sin confirmación explícita del usuario.

## 3. Lectura obligatoria del perfil activo
- Al iniciar cualquier tarea de PoE2, leer siempre `profiles/active.yaml` y luego el archivo YAML de perfil referenciado (`profiles/<slug>.yaml`).
- Usar ese perfil como fuente de verdad para: plataforma (`PS5` / `PC` / `Xbox`), cuenta, liga, personaje, nivel actual, build objetivo, fase, trampas de sinergia, equipo y currency/reservas.
- Si faltan tanto `profiles/active.yaml` como `.agents/plugins/poe2-mcp/mcp_config.json` (repo recién clonado), activar la skill `poe2-setup`. Si solo falta `profiles/active.yaml` o el usuario quiere agregar/cambiar personaje, activar `poe2-onboarding` antes de asumir datos.

## 4. Reglas para consolas (`PS5` / `Xbox`)
- Si `player.platform` es `PS5` o `Xbox`, priorizar siempre **Instant Buyout / Merchant Tabs** en el Trade oficial (`https://pathofexile2.com/trade`).
- Evitar listados manuales por whisper salvo que el usuario lo pida expresamente.
- Filtrar siempre por nivel requerido del ítem `<= character.level` (salvo que el usuario pida pre-compra para niveles futuros).

## 5. Limitaciones conocidas de la web oficial
- La vista oficial de personaje (`https://pathofexile2.com/my-account/characters/<id>`) **no expone**:
  - Stash (alijo)
  - Mochila / inventario
  - Gemas engarzadas y soportes
  - Árbol pasivo asignado
- Nunca inventar ni asumir esos datos; pedir confirmación al usuario cuando afecten una recomendación.

## 6. Privacidad y separación de datos
- Nunca escribir nombres de cuenta, personajes, URLs personales, currency ni resúmenes privados fuera de `profiles/`.
- Los archivos dentro de `profiles/` (salvo `profiles/.gitkeep`) deben permanecer siempre ignorados por Git.
- Al crear o modificar archivos públicos (`README.md`, `AGENTS.md`, `templates/`, `.agents/`, `scripts/`), mantenerlos 100% genéricos y reutilizables.

## 7. Uso del MCP y enrutamiento de skills
- Cuando se invoquen herramientas `poe2_*` del MCP `poe2-mcp-server`, pasar siempre la `league` del perfil activo (si aplica) para evitar consultas contra una liga por defecto incorrecta.
- Usar la skill específica en `.agents/skills/` según la tarea:
  - `poe2-setup`: configuración inicial guiada tras clonar el repo (plugin local del MCP, login en `pathofexile2.com`, selección de personaje, URL de build y primer perfil).
  - `poe2-onboarding`: agregar un personaje/build adicional o cambiar `profiles/active.yaml`.
  - `poe2-build-audit`: refrescar equipo equipado, comparar contra la guía y detectar trampas o cuellos de botella.
  - `poe2-trade-shopper`: convertir currency en vivo y buscar mejoras respetando presupuesto y plataforma.
  - `poe2-build-sync`: preparar/subir archivos `.build` y sincronizar `Item Filters`.
  - `poe2-gem-export`: generar/actualizar `profiles/<slug>-gemini-gem.md` para el Gem de Gemini en móvil.
