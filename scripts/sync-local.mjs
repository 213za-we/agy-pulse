import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const targetDir =
  process.env.AGY_PULSE_PLUGIN_DIR ||
  path.join(os.homedir(), '.gemini', 'config', 'plugins', 'agy-pulse');

const files = [
  'plugin.json',
  'mcp_config.json',
  'collector.mjs',
  'server.mjs',
  'ui.html',
  path.join('assets', 'logo.svg'),
];

for (const rel of files) {
  const src = path.join(rootDir, rel);
  const dst = path.join(targetDir, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
}

console.log(`Synced ${files.length} runtime files to ${targetDir}`);
