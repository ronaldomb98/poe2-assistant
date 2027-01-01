import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_URL = 'https://github.com/sergeyklay/poe2-mcp-server.git';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const toolsDir = path.join(rootDir, 'tools');
const targetDir = path.join(toolsDir, 'poe2-mcp-server');
const pluginDir = path.join(rootDir, '.agents', 'plugins', 'poe2-mcp');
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
const mcpConfig = {
  mcpServers: {
    'poe2-mcp': {
      command: 'node',
      args: [entryPath],
    },
  },
};
fs.writeFileSync(mcpConfigPath, `${JSON.stringify(mcpConfig, null, 2)}\n`, 'utf8');

console.log('');
console.log(`Listo: ${entryPath}`);
console.log(`Configuración local generada (ignorada por Git): ${mcpConfigPath}`);
console.log('El MCP quedó disponible únicamente para este workspace (no se modificó tu configuración global).');
console.log('Si las herramientas poe2_* no aparecen aún en Antigravity, recarga o reinicia la aplicación.');
