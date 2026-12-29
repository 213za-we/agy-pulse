// AGY Pulse — Zero-dependency MCP Stdio Server implementing Antigravity MCP Apps (SEP-1865).

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import { collectTelemetry, queryOfficialCliQuota, buildExportReport, syncModelCatalog } from './collector.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_URI = 'ui://agy-pulse/dashboard.html';
const APP_MIME = 'text/html;profile=mcp-app';
const SERVER_NAME = 'agy-pulse';
const SERVER_VERSION = '1.7.1';
const PLUGIN_DATA_DIR = process.env.AGY_PULSE_PLUGIN_DATA || '';
const QUOTA_STALE_MS = 180_000; // 3 minutes soft TTL

let quotaMemoryCache = null;
let quotaInFlight = null;

function getQuotaCachePath() {
  if (!PLUGIN_DATA_DIR) return null;
  return path.join(PLUGIN_DATA_DIR, 'quota-cache.json');
}

function loadQuotaCache() {
  if (quotaMemoryCache) return quotaMemoryCache;
  const p = getQuotaCachePath();
  if (!p || !fs.existsSync(p)) return null;
  try {
    const parsed = JSON.parse(fs.readFileSync(p, 'utf8'));
    if (parsed && typeof parsed === 'object' && parsed.checkedAt) {
      quotaMemoryCache = parsed;
      return parsed;
    }
  } catch { /* ignore */ }
  return null;
}

function saveQuotaCache(q) {
  if (!q || typeof q !== 'object') return;
  quotaMemoryCache = q;
  const p = getQuotaCachePath();
  if (!p) return;
  try {
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, `${JSON.stringify(q, null, 2)}\n`, 'utf8');
  } catch { /* ignore */ }
}

function isQuotaFresh(q) {
  if (!q || !q.checkedAt) return false;
  const age = Date.now() - Date.parse(q.checkedAt);
  return !Number.isNaN(age) && age >= 0 && age < QUOTA_STALE_MS;
}

function fetchQuotaDeduped(force = false) {
  const cached = loadQuotaCache();
  if (!force && cached && isQuotaFresh(cached)) {
    return Promise.resolve({ ...cached, fromCache: true });
  }
  if (!quotaInFlight) {
    quotaInFlight = queryOfficialCliQuota()
      .then((res) => {
        saveQuotaCache(res);
        return { ...res, fromCache: false };
      })
      .finally(() => {
        quotaInFlight = null;
      });
  }
  return quotaInFlight;
}

function getDefaultExportDir() {
  return path.join(os.homedir(), 'Downloads');
}

function getExportPresets() {
  const home = os.homedir();
  const pluginExports = PLUGIN_DATA_DIR
    ? path.join(PLUGIN_DATA_DIR, 'exports')
    : path.join(home, '.gemini', 'antigravity', 'plugin_data', 'agy-pulse', 'exports');
  return [
    { id: 'downloads', path: path.join(home, 'Downloads') },
    { id: 'desktop', path: path.join(home, 'Desktop') },
    { id: 'documents', path: path.join(home, 'Documents') },
    { id: 'plugin', path: pluginExports },
  ];
}

function normalizeExportDir(raw) {
  let s = typeof raw === 'string' ? raw.trim() : '';
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    s = s.slice(1, -1).trim();
  }
  if (!s) return getDefaultExportDir();
  if (s === '~' || s.startsWith('~/') || s.startsWith('~\\')) {
    s = path.join(os.homedir(), s.slice(1));
  }
  if (process.platform === 'win32') {
    const rest = /^[a-zA-Z]:/.test(s) ? s.slice(2) : s;
    if (/[*?"<>|:]/.test(rest)) {
      throw new Error('Path contains invalid Windows characters');
    }
  }
  const resolved = path.resolve(s);
  if (!path.isAbsolute(resolved)) {
    throw new Error('Export directory must be an absolute path');
  }
  if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
    throw new Error('Path points to an existing file, not a directory');
  }
  return resolved;
}

function formatLocalStamp(d = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

function getPrefsPath() {
  if (!PLUGIN_DATA_DIR) return null;
  return path.join(PLUGIN_DATA_DIR, 'prefs.json');
}

const VALID_QUOTA_MODES = new Set(['disabled', 'manual', 'auto']);

function loadPrefs() {
  const defaultExportDir = getDefaultExportDir();
  const exportPresets = getExportPresets();
  const p = getPrefsPath();
  let lang = 'en';
  let exportDir = defaultExportDir;
  let quotaMode = 'manual';
  if (p && fs.existsSync(p)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (parsed?.lang === 'zh') lang = 'zh';
      if (VALID_QUOTA_MODES.has(parsed?.quotaMode)) quotaMode = parsed.quotaMode;
      if (typeof parsed?.exportDir === 'string' && parsed.exportDir.trim()) {
        exportDir = normalizeExportDir(parsed.exportDir);
      }
    } catch { /* fallback to defaults */ }
  }
  return { lang, exportDir, quotaMode, defaultExportDir, exportPresets };
}

function savePrefs(patch) {
  const cur = loadPrefs();
  const lang = patch?.lang === 'zh' ? 'zh' : patch?.lang === 'en' ? 'en' : cur.lang;
  const quotaMode = VALID_QUOTA_MODES.has(patch?.quotaMode) ? patch.quotaMode : cur.quotaMode;
  let exportDir = cur.exportDir;
  if (patch && Object.prototype.hasOwnProperty.call(patch, 'exportDir')) {
    try {
      const resolved = normalizeExportDir(patch.exportDir);
      fs.mkdirSync(resolved, { recursive: true });
      exportDir = resolved;
    } catch (err) {
      return {
        ok: false,
        error: err?.message || String(err),
        ...cur,
      };
    }
  }
  const persisted = { lang, exportDir, quotaMode };
  const p = getPrefsPath();
  if (p) {
    try {
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, `${JSON.stringify(persisted, null, 2)}\n`, 'utf8');
    } catch { /* ignore */ }
  }
  return {
    ok: true,
    lang,
    exportDir,
    quotaMode,
    defaultExportDir: cur.defaultExportDir,
    exportPresets: cur.exportPresets,
  };
}

const SUPPORTED_VERSIONS = new Set([
  '2025-11-25',
  '2025-06-18',
  '2025-03-26',
  '2024-11-05',
]);

const TOOLS = [
  {
    name: 'open_pulse_dashboard',
    title: 'AGY Pulse',
    description:
      'Open the zero-injection AGY Pulse telemetry dashboard: live session context, cache hit rate, decode speed, per-model request counts, tool-call analytics, 6-month heatmap, and official agy CLI quota check.',
    inputSchema: {
      type: 'object',
      properties: {
        window: {
          type: 'string',
          enum: ['today', '7d', '30d', 'all'],
          description: 'Initial analytics time window (default: all)',
        },
        conversationId: {
          type: 'string',
          description: 'Optional conversation ID to inspect (defaults to most recently active main session)',
        },
      },
      additionalProperties: false,
    },
    _meta: {
      ui: {
        resourceUri: APP_URI,
      },
      'com.google.antigravity/ui': {
        entrypoints: [
          { type: 'aux_pane', title: 'AGY Pulse' },
          { type: 'global', title: 'AGY Pulse' },
        ],
      },
    },
  },
  {
    name: 'pulse_refresh',
    title: 'Refresh AGY Pulse Data',
    description: 'App-only read-only refresh endpoint to re-scan local telemetry or switch active session.',
    inputSchema: {
      type: 'object',
      properties: {
        window: {
          type: 'string',
          enum: ['today', '7d', '30d', 'all'],
        },
        conversationId: {
          type: 'string',
        },
        skipQuotaPrewarm: {
          type: 'boolean',
          description: 'When true, skip background CLI quota pre-warming (used by silent tab/focus refreshes)',
        },
      },
      additionalProperties: false,
    },
    _meta: {
      ui: {
        visibility: ['app'],
      },
    },
  },
  {
    name: 'pulse_check_cli_quota',
    title: 'Check Official agy CLI Quota',
    description: 'App-only endpoint invoking official `agy -p /usage` when installed (supports force refresh or fast cache).',
    inputSchema: {
      type: 'object',
      properties: {
        force: {
          type: 'boolean',
          description: 'Bypass 3-minute cache and run official agy -p /usage immediately',
        },
      },
      additionalProperties: false,
    },
    _meta: {
      ui: {
        visibility: ['app'],
      },
    },
  },
  {
    name: 'pulse_export',
    title: 'Export AGY Pulse Report',
    description: 'App-only endpoint saving a Markdown or CSV analytics report directly to the configured export directory.',
    inputSchema: {
      type: 'object',
      properties: {
        window: {
          type: 'string',
          enum: ['today', '7d', '30d', 'all'],
        },
        format: {
          type: 'string',
          enum: ['markdown', 'csv'],
        },
        exportDir: {
          type: 'string',
          description: 'Optional override export directory path',
        },
      },
      additionalProperties: false,
    },
    _meta: {
      ui: {
        visibility: ['app'],
      },
    },
  },
  {
    name: 'pulse_set_prefs',
    title: 'Save AGY Pulse Preferences',
    description: 'App-only endpoint persisting UI language (en/zh), export directory, and CLI quota query mode (disabled/manual/auto).',
    inputSchema: {
      type: 'object',
      properties: {
        lang: {
          type: 'string',
          enum: ['en', 'zh'],
        },
        exportDir: {
          type: 'string',
          description: 'Target directory path for exported MD/CSV files (empty resets to Downloads)',
        },
        quotaMode: {
          type: 'string',
          enum: ['disabled', 'manual', 'auto'],
          description: 'CLI quota querying policy: disabled (never run agy), manual (only on Refresh click), auto (3-min cache refresh on tab open)',
        },
      },
      additionalProperties: false,
    },
    _meta: {
      ui: {
        visibility: ['app'],
      },
    },
  },
  {
    name: 'pulse_sync_models',
    title: 'Sync Latest Model Catalog & Pricing',
    description: 'App-only endpoint fetching the latest public model catalog and token rates from OpenRouter and Antigravity docs, persisting them locally, and returning refreshed telemetry.',
    inputSchema: {
      type: 'object',
      properties: {
        window: {
          type: 'string',
          enum: ['today', '7d', '30d', 'all'],
        },
        conversationId: {
          type: 'string',
        },
      },
      additionalProperties: false,
    },
    _meta: {
      ui: {
        visibility: ['app'],
      },
    },
  },
];

function fmtCompact(n) {
  const v = Number(n || 0);
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(2)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`;
  return String(Math.round(v));
}

function buildTextSummary(data) {
  const win = data.windows?.[data.defaultWindow] || data.windows.all;
  const s = win.summary;
  const cur = data.activeSession;
  const lines = [
    `AGY Pulse (${win.window}): ${fmtCompact(s.totalTokens)} tokens (${s.requests} model requests, ${s.toolCalls} tool calls, ${s.cacheHitPct}% cache hit, est. $${s.costUsd.toFixed(4)} across ${s.sessions} sessions).`,
  ];
  if (cur) {
    lines.push(
      `Active session "${cur.title}" (${cur.latestModel}): ${fmtCompact(cur.latestContext)} / ${fmtCompact(cur.latestContextWindow)} context (${cur.contextPct}%), ${cur.requests} reqs, ${cur.toolCallsTotal} tool calls, ${cur.medianTps ?? '—'} tok/s median.`
    );
  }
  return lines.join('\n');
}

function loadUiHtml() {
  const htmlPath = process.env.AGY_PULSE_UI_HTML || path.join(__dirname, 'ui.html');
  return fs.readFileSync(htmlPath, 'utf8');
}

function writeMessage(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

async function handleRequest(msg) {
  if (!msg || typeof msg !== 'object') return;
  const hasId = Object.prototype.hasOwnProperty.call(msg, 'id') && msg.id !== undefined && msg.id !== null;
  const id = msg.id;
  const method = String(msg.method || '');
  const params = msg.params && typeof msg.params === 'object' ? msg.params : {};

  if (!hasId) return;

  try {
    if (method === 'initialize') {
      const reqVer = String(params.protocolVersion || '');
      const protocolVersion = SUPPORTED_VERSIONS.has(reqVer) ? reqVer : '2025-03-26';
      writeMessage({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion,
          capabilities: {
            tools: {},
            resources: {},
          },
          serverInfo: {
            name: SERVER_NAME,
            version: SERVER_VERSION,
          },
        },
      });
      return;
    }

    if (method === 'ping') {
      writeMessage({ jsonrpc: '2.0', id, result: {} });
      return;
    }

    if (method === 'tools/list') {
      writeMessage({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
      return;
    }

    if (method === 'resources/list') {
      writeMessage({
        jsonrpc: '2.0',
        id,
        result: {
          resources: [
            {
              uri: APP_URI,
              name: 'AGY Pulse',
              description: 'Zero-injection Antigravity telemetry and quota dashboard UI',
              mimeType: APP_MIME,
              _meta: {
                ui: {
                  prefersBorder: false,
                },
              },
            },
          ],
        },
      });
      return;
    }

    if (method === 'resources/read') {
      const uri = String(params.uri || '');
      if (uri !== APP_URI) {
        writeMessage({
          jsonrpc: '2.0',
          id,
          error: { code: -32602, message: `Unknown resource URI: ${uri}` },
        });
        return;
      }
      writeMessage({
        jsonrpc: '2.0',
        id,
        result: {
          contents: [
            {
              uri: APP_URI,
              mimeType: APP_MIME,
              text: loadUiHtml(),
              _meta: {
                ui: {
                  prefersBorder: false,
                },
              },
            },
          ],
        },
      });
      return;
    }

    if (method === 'tools/call') {
      const toolName = String(params.name || '');
      const args = params.arguments && typeof params.arguments === 'object' ? params.arguments : {};

      if (toolName === 'open_pulse_dashboard' || toolName === 'pulse_refresh') {
        const data = await collectTelemetry({
          window: args.window || 'all',
          conversationId: args.conversationId || null,
        });
        data.prefs = loadPrefs();
        const cachedQuota = loadQuotaCache();
        if (cachedQuota) data.quota = { ...cachedQuota, fromCache: true };
        writeMessage({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: buildTextSummary(data) }],
            structuredContent: data,
          },
        });
        return;
      }

      if (toolName === 'pulse_sync_models') {
        const syncResult = await syncModelCatalog();
        const data = await collectTelemetry({
          window: args.window || 'all',
          conversationId: args.conversationId || null,
        });
        data.prefs = loadPrefs();
        const cachedQuota = loadQuotaCache();
        if (cachedQuota) data.quota = { ...cachedQuota, fromCache: true };
        writeMessage({
          jsonrpc: '2.0',
          id,
          result: {
            content: [
              {
                type: 'text',
                text: syncResult.ok
                  ? `Synced ${syncResult.syncedCount} model rates (${syncResult.syncedAt}).`
                  : `Model catalog sync failed: ${syncResult.error}`,
              },
            ],
            structuredContent: {
              ok: syncResult.ok,
              sync: syncResult,
              telemetry: data,
            },
          },
        });
        return;
      }

      if (toolName === 'pulse_set_prefs') {
        const saved = savePrefs(args);
        writeMessage({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: saved.ok ? `Saved preferences: lang=${saved.lang}, quotaMode=${saved.quotaMode}, exportDir=${saved.exportDir}` : `Failed to save preferences: ${saved.error}` }],
            structuredContent: saved,
          },
        });
        return;
      }

      if (toolName === 'pulse_check_cli_quota') {
        const prefs = loadPrefs();
        if (prefs.quotaMode === 'disabled') {
          const cached = loadQuotaCache();
          const blocked = {
            ok: false,
            disabled: true,
            installed: cached?.installed ?? true,
            cliPath: cached?.cliPath || null,
            checkedAt: cached?.checkedAt || null,
            message: 'CLI quota querying is disabled in preferences.',
            hintCommand: 'agy usage --json',
            pools: cached?.pools || [],
            rawOutput: cached?.rawOutput || '',
            fromCache: true,
          };
          writeMessage({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{ type: 'text', text: blocked.message }],
              structuredContent: blocked,
            },
          });
          return;
        }
        const quota = await fetchQuotaDeduped(args.force === true);
        writeMessage({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: quota.message }],
            structuredContent: quota,
          },
        });
        return;
      }

      if (toolName === 'pulse_export') {
        const win = args.window || 'all';
        const fmt = args.format === 'csv' ? 'csv' : 'markdown';
        const ext = fmt === 'csv' ? 'csv' : 'md';
        const prefs = loadPrefs();
        let targetDir;
        try {
          targetDir = args.exportDir ? normalizeExportDir(args.exportDir) : prefs.exportDir;
          fs.mkdirSync(targetDir, { recursive: true });
        } catch (err) {
          writeMessage({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{ type: 'text', text: `Export failed: ${err?.message || String(err)}` }],
              structuredContent: {
                ok: false,
                error: err?.message || String(err),
                format: fmt,
                window: win,
                exportDir: prefs.exportDir,
              },
            },
          });
          return;
        }
        const data = await collectTelemetry({ window: win });
        const reportText = buildExportReport(data, win, fmt);
        const filename = `agy-pulse-${win}-${formatLocalStamp()}.${ext}`;
        const savedPath = path.join(targetDir, filename);
        const payload = fmt === 'csv' ? `\uFEFF${reportText}` : reportText;
        try {
          fs.writeFileSync(savedPath, payload, 'utf8');
        } catch (err) {
          writeMessage({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{ type: 'text', text: `Export write failed: ${err?.message || String(err)}` }],
              structuredContent: {
                ok: false,
                error: err?.message || String(err),
                format: fmt,
                window: win,
                exportDir: targetDir,
              },
            },
          });
          return;
        }
        writeMessage({
          jsonrpc: '2.0',
          id,
          result: {
            content: [{ type: 'text', text: `Saved ${fmt} report to ${savedPath}` }],
            structuredContent: {
              ok: true,
              format: fmt,
              window: win,
              filename,
              savedPath,
              exportDir: targetDir,
              bytes: Buffer.byteLength(payload, 'utf8'),
              text: reportText,
            },
          },
        });
        return;
      }

      writeMessage({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown tool: ${toolName}` },
      });
      return;
    }

    writeMessage({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  } catch (err) {
    writeMessage({
      jsonrpc: '2.0',
      id,
      error: { code: -32603, message: err?.message || String(err) },
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return;
  }
  void handleRequest(parsed);
});

rl.on('close', () => {
  process.exit(0);
});
