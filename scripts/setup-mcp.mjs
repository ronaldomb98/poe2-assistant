import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_URL = 'https://github.com/sergeyklay/poe2-mcp-server.git';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const toolsDir = path.join(rootDir, 'tools');
const targetDir = path.join(toolsDir, 'poe2-mcp-server');
const pluginDir = path.join(os.homedir(), '.gemini', 'config', 'plugins', 'poe2-mcp');
const pluginManifestPath = path.join(pluginDir, 'plugin.json');
const mcpConfigPath = path.join(pluginDir, 'mcp_config.json');
const entryPath = path.join(targetDir, 'dist', 'index.js');

const nodeMajor = Number.parseInt(process.versions.node.split('.')[0], 10);
if (Number.isNaN(nodeMajor) || nodeMajor < 22) {
  console.error(`Error: Se requiere Node.js >= 22 (detectado: ${process.version}).`);
  process.exit(1);
}

function run(cmd, args, cwd) {
  const result = spawnSync(cmd, args, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (result.error) {
    console.error(`Error ejecutando "${cmd}": ${result.error.message}`);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(`El comando "${cmd} ${args.join(' ')}" terminó con código ${result.status}.`);
    process.exit(result.status ?? 1);
  }
}

fs.mkdirSync(toolsDir, { recursive: true });

if (fs.existsSync(path.join(targetDir, '.git'))) {
  console.log(`Actualizando poe2-mcp-server en ${targetDir}...`);
  run('git', ['pull', '--ff-only'], targetDir);
} else {
  console.log(`Clonando poe2-mcp-server en ${targetDir}...`);
  run('git', ['clone', REPO_URL, targetDir], rootDir);
}

console.log('Instalando dependencias...');
run('npm', ['install'], targetDir);

console.log('Compilando poe2-mcp-server...');
run('npm', ['run', 'build'], targetDir);

if (!fs.existsSync(entryPath)) {
  console.error(`Error: no se encontró el archivo compilado esperado en ${entryPath}.`);
  process.exit(1);
}

fs.mkdirSync(pluginDir, { recursive: true });

const pluginManifest = {
  name: 'poe2-mcp',
  displayName: 'PoE2 MCP Server',
  description: 'Local Path of Exile 2 MCP server (poe.ninja, poe2scout, poe2wiki.net, poe2db.tw, PoB2).',
  repository: REPO_URL.replace(/\.git$/, ''),
};
fs.writeFileSync(pluginManifestPath, `${JSON.stringify(pluginManifest, null, 2)}\n`, 'utf8');

const mcpConfig = {
  mcpServers: {
    'poe2-mcp': {
      command: process.execPath,
      args: [entryPath],
    },
  },
};
fs.writeFileSync(mcpConfigPath, `${JSON.stringify(mcpConfig, null, 2)}\n`, 'utf8');

console.log('');
console.log(`Listo: ${entryPath}`);
console.log(`Plugin instalado en: ${pluginDir}`);
console.log(`Ejecutable Node fijado: ${process.execPath}`);
console.log('Puedes activarlo o desactivarlo cuando quieras desde Plugins en Antigravity (sin editar ~/.gemini/config/mcp_config.json).');
console.log('Abre un chat nuevo o recarga Antigravity para ver las herramientas poe2_*.');
