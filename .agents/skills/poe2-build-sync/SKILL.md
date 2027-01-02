---
name: poe2-build-sync
description: >-
  Use this skill when the user wants to download, inspect, or upload a .build file to
  pathofexile2.com/my-account/builds/upload for the PS5/Xbox/PC Build Planner, or sync
  and manage official Item Filters at pathofexile2.com/my-account/item-filters.
---

# PoE2 Build Sync

Gestiona archivos `.build` para el Build Planner oficial y la sincronización de `Item Filters`.

## Pasos

1. **Cargar perfil activo**:
   - Lee `profiles/active.yaml` y el YAML del perfil activo (`build.guide_url`, `build.target_phase`, `build.my_builds_url`, `player.platform`).

2. **Revisar primero `My Builds` (evitar duplicados)**:
   - Antes de descargar o subir nada, abre `https://pathofexile2.com/my-account/builds` y comprueba si la build o fase objetivo ya está cargada en la cuenta.
   - Si ya existe, registra su URL `https://pathofexile2.com/build/<id>` en el perfil y detente (salvo que el usuario pida explícitamente subir una copia o nueva versión).

3. **Preparar o inspeccionar el archivo `.build`**:
   - Obtén el archivo `.build` desde la guía o del usuario. Si Mobalytics/Maxroll no ofrece descarga directa `.build` para esa guía/fase, infórmalo claramente al usuario en lugar de quedarte buscando en bucle.
   - Si existe código de Path of Building (`pobb.in` / `poe.ninja/poe2/pob`), puedes inspeccionarlo o compararlo con `poe2_pob_decode` y `poe2_pob_compare` (MCP).
   - Verifica que el archivo corresponde a la fase y versión de parche correctas.
   - No guardes archivos `.build` ni `.filter` rastreados en Git (están ignorados en `.gitignore`).

4. **Subir `.build` a `My Builds` (sin borrar nada)**:
   - Copia el `.build` a `<Artifact Directory Path>/browser_sandbox/uploads/<archivo>.build` si vas a subirlo mediante el subagente `browser`.
   - Abre `https://pathofexile2.com/my-account/builds/upload` y carga el archivo.
   - **Regla estricta**: nunca borres ni sobrescribas builds existentes en `My Builds` sin confirmación explícita del usuario.
   - Confirma que la nueva build aparezca en `My Builds` y captura su URL `https://pathofexile2.com/build/<id>`.
   - Recuerda al usuario en consola (`PS5`/`Xbox`) que puede abrirla en el Build Planner dentro del juego tras sincronizar.

5. **Sincronizar `Item Filters` (si se solicita)**:
   - Abre `https://pathofexile2.com/my-account/item-filters` (o la integración oficial del usuario con FilterBlade / NeverSink).
   - Crea o suscribe el filtro adecuado al progreso actual (leveling / early endgame / strict).
   - **Regla estricta**: nunca elimines filtros existentes sin confirmación explícita.
   - Verifica que el filtro aparezca activo/seguido en la cuenta.

6. **Registrar resultado y verificar**:
   - Actualiza `build.my_builds_url` (y notas de filtro si aplica) en el YAML del perfil activo.
   - Verifica con `git status` que no hayan quedado archivos `.build` o `.filter` sin ignorar.
