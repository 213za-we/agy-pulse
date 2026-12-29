// AGY Pulse — Zero-injection read-only local telemetry collector
// + reserved official Antigravity CLI (`agy -p /usage`) quota bridge.
// Pure Node.js built-ins only (Node >= 22.5 for node:sqlite). Zero external deps.

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';

const AG_DIR = process.env.AGY_PULSE_AG_DIR || path.join(os.homedir(), '.gemini', 'antigravity');
const PLUGIN_DATA_DIR = process.env.AGY_PULSE_PLUGIN_DATA || '';

// Built-in 2026 verified public API reference rates ($ per 1M tokens) & context ceilings.
// Native Antigravity Gemini 4 / Helium models use Antigravity's documented 512K context ceiling.
const BUILTIN_MODEL_CATALOG = [
  // Google Gemini 4 / Antigravity Native
  { id: 'gemini-4-carbon', label: 'Gemini 4 Carbon', provider: 'Google', input: 4.00, cacheRead: 0.20, output: 20.00, contextWindow: 512_000, aliases: ['gemini-4-carbon', 'carbon'] },
  { id: 'gemini-4-argon', label: 'Gemini 4 Argon', provider: 'Google', input: 4.00, cacheRead: 0.20, output: 20.00, contextWindow: 512_000, aliases: ['gemini-4-argon', 'argon'] },
  { id: 'gemini-4-neon', label: 'Gemini 4 Neon', provider: 'Google', input: 3.00, cacheRead: 0.15, output: 15.00, contextWindow: 512_000, aliases: ['gemini-4-neon', 'neon'] },
  { id: 'gemini-helium', label: 'Gemini Helium', provider: 'Google', input: 1.50, cacheRead: 0.075, output: 7.50, contextWindow: 512_000, aliases: ['gemini-helium', 'gemini-4-helium', 'helium'] },
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen', provider: 'Google', input: 1.50, cacheRead: 0.075, output: 7.50, contextWindow: 512_000, aliases: ['gemini-4-hydrogen', 'hydrogen'] },
  // Google Gemini 3.x & 2.5
  { id: 'gemini-3.8-flash', label: 'Gemini 3.8 Flash', provider: 'Google', input: 0.825, cacheRead: 0.0825, output: 4.125, contextWindow: 512_000, aliases: ['gemini-3.8-flash', 'gemini-3-8-flash'] },
  { id: 'gemini-3.7-flash', label: 'Gemini 3.7 Flash', provider: 'Google', input: 0.75, cacheRead: 0.075, output: 3.75, contextWindow: 512_000, aliases: ['gemini-3.7-flash', 'gemini-3-7-flash'] },
  { id: 'gemini-3.6-flash', label: 'Gemini 3.6 Flash', provider: 'Google', input: 0.75, cacheRead: 0.075, output: 3.75, contextWindow: 512_000, aliases: ['gemini-3.6-flash', 'gemini-3-6-flash'] },
  { id: 'gemini-3.5-flash', label: 'Gemini 3.5 Flash', provider: 'Google', input: 1.50, cacheRead: 0.15, output: 9.00, contextWindow: 512_000, aliases: ['gemini-3.5-flash', 'gemini-3-5-flash'] },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash-Lite', provider: 'Google', input: 0.30, cacheRead: 0.03, output: 2.50, contextWindow: 512_000, aliases: ['gemini-3.5-flash-lite', 'gemini-3-5-flash-lite'] },
  { id: 'gemini-3.1-pro', label: 'Gemini 3.1 Pro', provider: 'Google', input: 2.00, cacheRead: 0.20, output: 12.00, contextWindow: 512_000, aliases: ['gemini-3.1-pro', 'gemini-3-1-pro', 'gemini-3.1-pro-preview'] },
  { id: 'gemini-3.1-flash-lite', label: 'Gemini 3.1 Flash-Lite', provider: 'Google', input: 0.25, cacheRead: 0.025, output: 1.50, contextWindow: 512_000, aliases: ['gemini-3.1-flash-lite', 'gemini-3-1-flash-lite'] },
  { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro', provider: 'Google', input: 1.25, cacheRead: 0.125, output: 10.00, contextWindow: 512_000, aliases: ['gemini-2.5-pro'] },
  { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash', provider: 'Google', input: 0.30, cacheRead: 0.03, output: 2.50, contextWindow: 512_000, aliases: ['gemini-2.5-flash'] },
  { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash-Lite', provider: 'Google', input: 0.10, cacheRead: 0.01, output: 0.40, contextWindow: 512_000, aliases: ['gemini-2.5-flash-lite'] },
  // Anthropic Claude
  { id: 'claude-opus-5.6', label: 'Claude Opus 5.6', provider: 'Anthropic', input: 4.00, cacheRead: 0.20, output: 20.00, contextWindow: 200_000, aliases: ['claude-opus-5.6', 'claude-opus-5-6'] },
  { id: 'claude-sonnet-5.6', label: 'Claude Sonnet 5.6', provider: 'Anthropic', input: 2.00, cacheRead: 0.10, output: 10.00, contextWindow: 200_000, aliases: ['claude-sonnet-5.6', 'claude-sonnet-5-6'] },
  { id: 'claude-opus-5.5', label: 'Claude Opus 5.5', provider: 'Anthropic', input: 4.00, cacheRead: 0.20, output: 20.00, contextWindow: 200_000, aliases: ['claude-opus-5.5', 'claude-opus-5-5'] },
  { id: 'claude-sonnet-5.5', label: 'Claude Sonnet 5.5', provider: 'Anthropic', input: 2.00, cacheRead: 0.10, output: 10.00, contextWindow: 200_000, aliases: ['claude-sonnet-5.5', 'claude-sonnet-5-5'] },
  { id: 'claude-haiku-5.5', label: 'Claude Haiku 5.5', provider: 'Anthropic', input: 0.10, cacheRead: 0.01, output: 0.50, contextWindow: 200_000, aliases: ['claude-haiku-5.5', 'claude-haiku-5-5'] },
  { id: 'claude-opus-5', label: 'Claude Opus 5', provider: 'Anthropic', input: 5.00, cacheRead: 0.50, output: 25.00, contextWindow: 200_000, aliases: ['claude-opus-5'] },
  { id: 'claude-sonnet-5', label: 'Claude Sonnet 5', provider: 'Anthropic', input: 2.00, cacheRead: 0.20, output: 10.00, contextWindow: 200_000, aliases: ['claude-sonnet-5'] },
  { id: 'claude-opus-4.8', label: 'Claude Opus 4.8 / 4.7', provider: 'Anthropic', input: 5.00, cacheRead: 0.50, output: 25.00, contextWindow: 200_000, aliases: ['claude-opus-4.8', 'claude-opus-4-8', 'claude-opus-4.7', 'claude-opus-4-7'] },
  { id: 'claude-opus-4.6', label: 'Claude Opus 4.6 / 4.5', provider: 'Anthropic', input: 5.00, cacheRead: 0.50, output: 25.00, contextWindow: 200_000, aliases: ['claude-opus-4.6', 'claude-opus-4-6', 'claude-opus-4.5', 'claude-opus-4-5'] },
  { id: 'claude-sonnet-4.6', label: 'Claude Sonnet 4.6 / 4.5', provider: 'Anthropic', input: 3.00, cacheRead: 0.30, output: 15.00, contextWindow: 200_000, aliases: ['claude-sonnet-4.6', 'claude-sonnet-4-6', 'claude-sonnet-4.5', 'claude-sonnet-4-5'] },
  { id: 'claude-haiku-4.5', label: 'Claude Haiku 4.5', provider: 'Anthropic', input: 1.00, cacheRead: 0.10, output: 5.00, contextWindow: 200_000, aliases: ['claude-haiku-4.5', 'claude-haiku-4-5'] },
  { id: 'claude-opus-4.1', label: 'Claude Opus 4.1', provider: 'Anthropic', input: 15.00, cacheRead: 1.50, output: 75.00, contextWindow: 200_000, aliases: ['claude-opus-4.1', 'claude-opus-4-1', 'claude-opus-4'] },
  // OpenAI GPT & o-series
  { id: 'gpt-5.6-sol', label: 'GPT-5.6 Sol', provider: 'OpenAI', input: 5.00, cacheRead: 0.50, output: 30.00, contextWindow: 400_000, aliases: ['gpt-5.6-sol', 'gpt-5.6-sol-pro'] },
  { id: 'gpt-5.6-terra', label: 'GPT-5.6 Terra', provider: 'OpenAI', input: 2.00, cacheRead: 0.20, output: 12.00, contextWindow: 400_000, aliases: ['gpt-5.6-terra', 'gpt-5.6-terra-pro'] },
  { id: 'gpt-5.6-luna', label: 'GPT-5.6 Luna', provider: 'OpenAI', input: 0.20, cacheRead: 0.02, output: 1.20, contextWindow: 400_000, aliases: ['gpt-5.6-luna', 'gpt-5.6-luna-pro'] },
  { id: 'gpt-5.5', label: 'GPT-5.5', provider: 'OpenAI', input: 5.00, cacheRead: 0.50, output: 30.00, contextWindow: 400_000, aliases: ['gpt-5.5'] },
  { id: 'gpt-5.4', label: 'GPT-5.4', provider: 'OpenAI', input: 2.50, cacheRead: 0.25, output: 15.00, contextWindow: 400_000, aliases: ['gpt-5.4'] },
  { id: 'gpt-5.4-mini', label: 'GPT-5.4 Mini', provider: 'OpenAI', input: 0.75, cacheRead: 0.075, output: 4.50, contextWindow: 400_000, aliases: ['gpt-5.4-mini'] },
  { id: 'gpt-5.4-nano', label: 'GPT-5.4 Nano', provider: 'OpenAI', input: 0.20, cacheRead: 0.02, output: 1.25, contextWindow: 400_000, aliases: ['gpt-5.4-nano'] },
  { id: 'gpt-5.2', label: 'GPT-5.2 / 5.3 Codex', provider: 'OpenAI', input: 1.75, cacheRead: 0.175, output: 14.00, contextWindow: 400_000, aliases: ['gpt-5.2', 'gpt-5.2-codex', 'gpt-5.3-codex'] },
  { id: 'gpt-5', label: 'GPT-5 / 5.1', provider: 'OpenAI', input: 1.25, cacheRead: 0.125, output: 10.00, contextWindow: 400_000, aliases: ['gpt-5', 'gpt-5.1', 'gpt-5.1-codex'] },
  { id: 'gpt-5-mini', label: 'GPT-5 Mini', provider: 'OpenAI', input: 0.25, cacheRead: 0.03, output: 2.00, contextWindow: 400_000, aliases: ['gpt-5-mini', 'gpt-5.1-codex-mini'] },
  { id: 'gpt-4.1', label: 'GPT-4.1', provider: 'OpenAI', input: 2.00, cacheRead: 0.50, output: 8.00, contextWindow: 1_000_000, aliases: ['gpt-4.1'] },
  { id: 'o3', label: 'OpenAI o3', provider: 'OpenAI', input: 2.00, cacheRead: 0.50, output: 8.00, contextWindow: 200_000, aliases: ['o3'] },
  { id: 'o4-mini', label: 'OpenAI o4-mini', provider: 'OpenAI', input: 1.10, cacheRead: 0.275, output: 4.40, contextWindow: 200_000, aliases: ['o4-mini'] },
];

// Pattern fallbacks when an unseen model variant does not match exact/normalized IDs.
// Ordered strictly from flagship/most-specific to generic — NEVER matches `carbon` as `lite`!
const FALLBACK_PRICING_PATTERNS = [
  { match: /carbon|argon/i, input: 4.00, cacheRead: 0.20, output: 20.00, contextWindow: 512_000 },
  { match: /neon/i, input: 3.00, cacheRead: 0.15, output: 15.00, contextWindow: 512_000 },
  { match: /helium|hydrogen/i, input: 1.50, cacheRead: 0.075, output: 7.50, contextWindow: 512_000 },
  { match: /gemini.*3\.1.*pro/i, input: 2.00, cacheRead: 0.20, output: 12.00, contextWindow: 512_000 },
  { match: /gemini.*pro|ultra/i, input: 1.25, cacheRead: 0.125, output: 10.00, contextWindow: 512_000 },
  { match: /flash.*lite|\blite\b/i, input: 0.10, cacheRead: 0.01, output: 0.40, contextWindow: 512_000 },
  { match: /gemini.*3\.[678].*flash/i, input: 0.75, cacheRead: 0.075, output: 3.75, contextWindow: 512_000 },
  { match: /flash/i, input: 0.30, cacheRead: 0.03, output: 2.50, contextWindow: 512_000 },
  { match: /claude.*opus.*5\.[56]/i, input: 4.00, cacheRead: 0.20, output: 20.00, contextWindow: 200_000 },
  { match: /claude.*sonnet.*5/i, input: 2.00, cacheRead: 0.10, output: 10.00, contextWindow: 200_000 },
  { match: /claude.*haiku.*5/i, input: 0.10, cacheRead: 0.01, output: 0.50, contextWindow: 200_000 },
  { match: /claude.*opus.*4\.[5-9]|claude.*opus.*5/i, input: 5.00, cacheRead: 0.50, output: 25.00, contextWindow: 200_000 },
  { match: /claude.*opus/i, input: 15.00, cacheRead: 1.50, output: 75.00, contextWindow: 200_000 },
  { match: /claude.*sonnet/i, input: 3.00, cacheRead: 0.30, output: 15.00, contextWindow: 200_000 },
  { match: /claude.*haiku/i, input: 1.00, cacheRead: 0.10, output: 5.00, contextWindow: 200_000 },
  { match: /gpt-5\.[56].*sol|gpt-5\.5(?!-pro)/i, input: 5.00, cacheRead: 0.50, output: 30.00, contextWindow: 400_000 },
  { match: /gpt-5\.4(?!-(mini|nano|pro))/i, input: 2.50, cacheRead: 0.25, output: 15.00, contextWindow: 400_000 },
  { match: /gpt-5\.[23]/i, input: 1.75, cacheRead: 0.175, output: 14.00, contextWindow: 400_000 },
  { match: /gpt|o3|o4/i, input: 2.00, cacheRead: 0.20, output: 10.00, contextWindow: 400_000 },
];

const DEFAULT_PRICING = { input: 3.00, cacheRead: 0.15, output: 15.00, contextWindow: 512_000 };

let syncedCatalog = null;
let catalogLookup = null;
let catalogVersion = 1;
const transcriptCache = new Map();

function getCatalogCachePath() {
  if (!PLUGIN_DATA_DIR) return null;
  return path.join(PLUGIN_DATA_DIR, 'model-catalog.json');
}

function normalizeModelId(raw) {
  let s = String(raw || '').trim().toLowerCase();
  s = s.replace(/^(google|anthropic|openai)\//, '');
  s = s.replace(/:(thinking|free|exacto|extended|beta)$/g, '');
  for (let i = 0; i < 2; i++) {
    s = s.replace(/-(tiered|thinking|reasoning)-(xhigh|high|medium|low|max)$/g, '');
    s = s.replace(/-(xhigh|high|medium|low|max|tiered|thinking)$/g, '');
  }
  return s;
}

function isAntigravityNativeGemini(id) {
  return /^(gemini-4-|gemini-helium|gemini-3\.|gemini-2\.5)/i.test(id);
}

function loadSyncedCatalogFromDisk() {
  if (syncedCatalog !== null) return syncedCatalog;
  const p = getCatalogCachePath();
  if (p && fs.existsSync(p)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.entries)) {
        syncedCatalog = parsed;
        return syncedCatalog;
      }
    } catch { /* fallback to built-in */ }
  }
  syncedCatalog = { syncedAt: null, sources: null, entries: [] };
  return syncedCatalog;
}

function buildCatalogLookup() {
  if (catalogLookup) return catalogLookup;
  const map = new Map();
  // Seed built-in defaults first
  for (const item of BUILTIN_MODEL_CATALOG) {
    const entry = { ...item, source: 'builtin' };
    map.set(item.id, entry);
    if (Array.isArray(item.aliases)) {
      for (const a of item.aliases) map.set(a.toLowerCase(), entry);
    }
  }
  // Overlay live-synced entries (higher priority)
  const synced = loadSyncedCatalogFromDisk();
  for (const item of synced.entries || []) {
    if (!item || !item.id) continue;
    const norm = normalizeModelId(item.id);
    const prev = map.get(norm);
    const merged = {
      id: norm,
      label: item.label || prev?.label || norm,
      provider: item.provider || prev?.provider || 'Other',
      input: Number(item.input),
      cacheRead: Number(item.cacheRead),
      output: Number(item.output),
      contextWindow: isAntigravityNativeGemini(norm)
        ? 512_000
        : Number(item.contextWindow || prev?.contextWindow || 200_000),
      source: 'live',
      inAntigravityDocs: Boolean(item.inAntigravityDocs),
    };
    if (Number.isFinite(merged.input) && Number.isFinite(merged.output)) {
      if (!Number.isFinite(merged.cacheRead)) {
        merged.cacheRead = Number((merged.input * 0.1).toFixed(4));
      }
      map.set(norm, merged);
      if (prev?.aliases) {
        for (const a of prev.aliases) map.set(a.toLowerCase(), merged);
      }
      // Also map dash-separated version aliases (e.g. claude-opus-5-5 <-> claude-opus-5.5)
      if (/\d\.\d/.test(norm)) map.set(norm.replace(/(\d)\.(\d)/g, '$1-$2'), merged);
    }
  }
  catalogLookup = map;
  return map;
}

export function getModelCatalogSnapshot() {
  const synced = loadSyncedCatalogFromDisk();
  const lookup = buildCatalogLookup();
  const uniqueMap = new Map();
  // Keep built-in canonical order first, then append newly discovered live models
  for (const b of BUILTIN_MODEL_CATALOG) {
    const resolved = lookup.get(b.id) || { ...b, source: 'builtin' };
    uniqueMap.set(b.id, {
      id: b.id,
      label: resolved.label || b.label,
      provider: resolved.provider || b.provider,
      input: resolved.input,
      cacheRead: resolved.cacheRead,
      output: resolved.output,
      contextWindow: resolved.contextWindow,
      source: resolved.source || 'builtin',
      inAntigravityDocs: Boolean(resolved.inAntigravityDocs),
    });
  }
  for (const item of synced.entries || []) {
    const norm = normalizeModelId(item.id);
    if (!norm || uniqueMap.has(norm)) continue;
    const resolved = lookup.get(norm);
    if (!resolved) continue;
    uniqueMap.set(norm, {
      id: norm,
      label: resolved.label,
      provider: resolved.provider,
      input: resolved.input,
      cacheRead: resolved.cacheRead,
      output: resolved.output,
      contextWindow: resolved.contextWindow,
      source: resolved.source || 'live',
      inAntigravityDocs: Boolean(resolved.inAntigravityDocs),
    });
  }
  return {
    syncedAt: synced.syncedAt || null,
    sources: synced.sources || null,
    totalModels: uniqueMap.size,
    models: [...uniqueMap.values()],
  };
}

export function getModelSpec(modelName) {
  const raw = String(modelName || '').trim();
  const norm = normalizeModelId(raw);
  const lookup = buildCatalogLookup();
  if (lookup.has(norm)) return lookup.get(norm);
  const rawLower = raw.toLowerCase();
  if (lookup.has(rawLower)) return lookup.get(rawLower);
  // Dash/dot normalization fallback (e.g., gemini-3-8-flash -> gemini-3.8-flash)
  const dotNorm = norm.replace(/(\d)-(\d)/g, '$1.$2');
  if (lookup.has(dotNorm)) return lookup.get(dotNorm);

  for (const p of FALLBACK_PRICING_PATTERNS) {
    if (p.match.test(raw)) return p;
  }
  return DEFAULT_PRICING;
}

export function estimateCostUsd(modelName, inputTokens, cacheReadTokens, outputTokens) {
  const spec = getModelSpec(modelName);
  return (
    (inputTokens / 1_000_000) * spec.input +
    (cacheReadTokens / 1_000_000) * spec.cacheRead +
    (outputTokens / 1_000_000) * spec.output
  );
}

export async function syncModelCatalog() {
  const OPENROUTER_URL = 'https://openrouter.ai/api/v1/models';
  const AGY_MODELS_URL = 'https://antigravity.google/docs/models.md';

  const fetchWithTimeout = async (url, timeoutMs = 12_000) => {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(timeoutMs),
      headers: { Accept: 'application/json, text/plain, */*', 'User-Agent': 'agy-pulse/1.7.0' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res;
  };

  const [orSettled, docsSettled] = await Promise.allSettled([
    fetchWithTimeout(OPENROUTER_URL, 14_000).then((r) => r.json()),
    fetchWithTimeout(AGY_MODELS_URL, 10_000).then((r) => r.text()),
  ]);

  const docsModels = new Set();
  let docsOk = false;
  let docsError = null;
  if (docsSettled.status === 'fulfilled' && typeof docsSettled.value === 'string') {
    docsOk = true;
    const md = docsSettled.value;
    const docPatterns = [
      [/gemini\s+neon|gemini-4-neon/i, 'gemini-4-neon'],
      [/gemini\s+carbon|gemini-4-carbon/i, 'gemini-4-carbon'],
      [/gemini\s+helium|gemini-helium/i, 'gemini-helium'],
      [/gemini\s+hydrogen|gemini-4-hydrogen/i, 'gemini-4-hydrogen'],
      [/gemini\s+argon|gemini-4-argon/i, 'gemini-4-argon'],
      [/gemini\s+3\.8\s+flash/i, 'gemini-3.8-flash'],
      [/gemini\s+3\.7\s+flash/i, 'gemini-3.7-flash'],
      [/gemini\s+3\.6\s+flash/i, 'gemini-3.6-flash'],
      [/gemini\s+3\.1\s+pro/i, 'gemini-3.1-pro'],
      [/claude\s+sonnet\s+5\.5/i, 'claude-sonnet-5.5'],
      [/claude\s+opus\s+5\.5/i, 'claude-opus-5.5'],
      [/claude\s+sonnet\s+5\.6/i, 'claude-sonnet-5.6'],
      [/claude\s+opus\s+5\.6/i, 'claude-opus-5.6'],
    ];
    for (const [re, canonical] of docPatterns) {
      if (re.test(md)) docsModels.add(canonical);
    }
  } else {
    docsError = docsSettled.reason?.message || 'Failed to fetch Antigravity docs';
  }

  let orOk = false;
  let orError = null;
  const entries = [];
  const seenIds = new Set();

  if (orSettled.status === 'fulfilled' && Array.isArray(orSettled.value?.data)) {
    orOk = true;
    const providerMap = { google: 'Google', anthropic: 'Anthropic', openai: 'OpenAI' };
    const relevantRe = /^(google\/gemini-(4|helium|3\.|2\.5)|anthropic\/claude-(opus|sonnet|haiku)-(5|4)|openai\/(gpt-5|gpt-4\.1|o3|o4))/i;
    const skipRe = /(:batch|:free|:extended|image|audio|realtime|tts|whisper|embedding|moderation|preview-customtools|-chat$|-cyber$)/i;

    for (const m of orSettled.value.data) {
      const fullId = String(m?.id || '');
      if (!relevantRe.test(fullId) || skipRe.test(fullId)) continue;
      const p = m.pricing || {};
      const inRate = Number(p.prompt) * 1_000_000;
      const outRate = Number(p.completion) * 1_000_000;
      if (!Number.isFinite(inRate) || !Number.isFinite(outRate) || (inRate === 0 && outRate === 0)) continue;
      const cacheRaw = p.input_cache_read !== undefined && p.input_cache_read !== null
        ? Number(p.input_cache_read) * 1_000_000
        : NaN;
      const cacheRate = Number.isFinite(cacheRaw) && cacheRaw >= 0 ? cacheRaw : Number((inRate * 0.1).toFixed(4));
      const [provPrefix] = fullId.split('/');
      let normId = normalizeModelId(fullId);
      if (normId === 'gemini-3.1-pro-preview') normId = 'gemini-3.1-pro';
      if (seenIds.has(normId)) continue;
      seenIds.add(normId);

      const cleanLabel = String(m.name || normId)
        .replace(/^(Google|Anthropic|OpenAI):\s*/i, '')
        .trim();

      entries.push({
        id: normId,
        label: cleanLabel,
        provider: providerMap[provPrefix.toLowerCase()] || 'Other',
        input: Number(inRate.toFixed(4)),
        cacheRead: Number(cacheRate.toFixed(4)),
        output: Number(outRate.toFixed(4)),
        contextWindow: isAntigravityNativeGemini(normId)
          ? 512_000
          : Number(m.context_length || 200_000),
        inAntigravityDocs: docsModels.has(normId),
      });
    }
  } else {
    orError = orSettled.reason?.message || 'Failed to fetch OpenRouter model catalog';
  }

  if (!orOk && !docsOk) {
    return {
      ok: false,
      syncedAt: loadSyncedCatalogFromDisk().syncedAt,
      syncedCount: 0,
      error: `OpenRouter: ${orError}; Antigravity Docs: ${docsError}`,
      sources: {
        openrouter: { ok: false, error: orError, count: 0 },
        antigravityDocs: { ok: false, error: docsError, count: 0 },
      },
    };
  }

  const prev = loadSyncedCatalogFromDisk();
  const nextCatalog = {
    syncedAt: new Date().toISOString(),
    sources: {
      openrouter: { ok: orOk, count: entries.length, error: orError },
      antigravityDocs: { ok: docsOk, count: docsModels.size, models: [...docsModels], error: docsError },
    },
    entries: orOk && entries.length > 0 ? entries : (prev.entries || []),
  };

  syncedCatalog = nextCatalog;
  catalogLookup = null;
  catalogVersion++;
  transcriptCache.clear();

  const cachePath = getCatalogCachePath();
  if (cachePath) {
    try {
      fs.mkdirSync(path.dirname(cachePath), { recursive: true });
      fs.writeFileSync(cachePath, `${JSON.stringify(nextCatalog, null, 2)}\n`, 'utf8');
    } catch { /* non-fatal */ }
  }

  return {
    ok: true,
    syncedAt: nextCatalog.syncedAt,
    syncedCount: nextCatalog.entries.length,
    docsModelCount: docsModels.size,
    sources: nextCatalog.sources,
  };
}

function classifyTool(toolName) {
  const n = String(toolName || '');
  if (n.startsWith('mcp_') || n === 'call_mcp_tool') return 'MCP';
  if (/subagent|swarm|send_message|run_workflow/i.test(n)) return 'Agent';
  if (/update_steps|update_focus|ask_question/i.test(n)) return 'UI';
  if (/search_web|search_marketplace/i.test(n)) return 'Web';
  return 'Built-in';
}

function toLocalDateKey(isoOrMs) {
  const d = new Date(isoOrMs);
  if (Number.isNaN(d.getTime())) return null;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function median(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

// Properly parses JSON arrays like '["file:///e%3A/Gemini/demoC"]' as well as raw URIs/paths
function parseWorkspaceInfo(uriText, projectId) {
  const uris = [];
  if (uriText && typeof uriText === 'string') {
    const trimmed = uriText.trim();
    if (trimmed) {
      if (trimmed.startsWith('[')) {
        try {
          const parsed = JSON.parse(trimmed);
          if (Array.isArray(parsed)) {
            for (const item of parsed) {
              if (typeof item === 'string' && item.trim()) uris.push(item.trim());
            }
          }
        } catch {
          // Fall through to sanitized split
        }
      }
      if (!uris.length) {
        for (const piece of trimmed.split(/[\n,]+/)) {
          const cleaned = piece.trim().replace(/^[\[\]"'\s]+|[\[\]"'\s]+$/g, '');
          if (cleaned) uris.push(cleaned);
        }
      }
    }
  }

  if (uris.length > 0) {
    const normalizePath = (u) => {
      let s = u.replace(/^file:\/\/\/?/i, '');
      try { s = decodeURIComponent(s); } catch { /* ignore */ }
      s = s.replace(/^\/+([a-zA-Z]:)/, '$1').replace(/[/\\]+$/, '');
      return s;
    };
    const fullPaths = uris.map(normalizePath).filter(Boolean);
    if (fullPaths.length > 0) {
      const parts = fullPaths[0].split(/[\\/]+/).filter(Boolean);
      const base = parts.length > 0 ? parts[parts.length - 1] : fullPaths[0];
      const label = fullPaths.length > 1 ? `${base} +${fullPaths.length - 1}` : base;
      return { label, fullPath: fullPaths.join(', ') };
    }
  }

  if (projectId && projectId !== 'outside-of-project') {
    return { label: projectId, fullPath: projectId };
  }
  return { label: 'Standalone', fullPath: '' };
}

function readConversationSummaries() {
  const map = new Map();
  const dbPath = path.join(AG_DIR, 'conversation_summaries.db');
  if (!fs.existsSync(dbPath)) return { map, dbBytes: 0 };

  let dbBytes = 0;
  try {
    dbBytes = fs.statSync(dbPath).size;
  } catch { /* ignore */ }

  let db;
  try {
    db = new DatabaseSync(dbPath, { readOnly: true });
    const rows = db.prepare(`
      SELECT conversation_id, title, step_count, last_modified_time, workspace_uris,
             status, project_id, agent_name, parent_conversation_id, nesting_depth
      FROM conversation_summaries
      ORDER BY last_modified_time DESC
    `).all();
    for (const r of rows) {
      const ws = parseWorkspaceInfo(r.workspace_uris, r.project_id);
      map.set(r.conversation_id, {
        id: r.conversation_id,
        title: (r.title || '').trim() || `Session ${String(r.conversation_id).slice(0, 8)}`,
        stepCount: Number(r.step_count || 0),
        lastModifiedTime: r.last_modified_time || null,
        workspace: ws.label,
        workspacePath: ws.fullPath,
        status: r.status || '',
        isSubagent: Boolean(r.parent_conversation_id || Number(r.nesting_depth || 0) > 0),
        parentId: r.parent_conversation_id || null,
      });
    }
  } catch {
    // Fall back cleanly if DB is temporarily busy
  } finally {
    try { db?.close(); } catch { /* ignore */ }
  }
  return { map, dbBytes };
}

function extractToolNames(toolCalls) {
  if (!Array.isArray(toolCalls)) return [];
  const names = [];
  for (const tc of toolCalls) {
    if (!tc) continue;
    if (typeof tc === 'string') {
      names.push(tc);
    } else if (typeof tc === 'object') {
      const n = tc.name || tc.toolName || tc.function?.name || 'unknown_tool';
      names.push(String(n));
    }
  }
  return names;
}

async function parseTranscriptFile(convId, filePath, summary) {
  let fileBytes = 0;
  let mtimeMs = 0;
  try {
    const st = await fs.promises.stat(filePath);
    fileBytes = st.size;
    mtimeMs = st.mtimeMs;
  } catch {
    return null;
  }

  const cached = transcriptCache.get(filePath);
  if (
    cached &&
    cached.mtimeMs === mtimeMs &&
    cached.size === fileBytes &&
    cached.catalogVersion === catalogVersion
  ) {
    const base = cached.session;
    return {
      ...base,
      title: summary?.title || base.title,
      workspace: summary?.workspace || base.workspace,
      workspacePath: summary?.workspacePath || base.workspacePath,
      isSubagent: summary ? Boolean(summary.isSubagent) : base.isSubagent,
    };
  }

  let raw = '';
  try {
    raw = await fs.promises.readFile(filePath, 'utf8');
  } catch {
    return null;
  }

  const rawLines = raw.split('\n');
  const entries = [];
  for (const line of rawLines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      entries.push(JSON.parse(trimmed));
    } catch { /* ignore partial trailing line */ }
  }

  const steps = [];
  let userTurns = 0;
  let compactions = 0;
  let errors = 0;
  let toolCallsTotal = 0;

  let totalInput = 0;
  let totalCacheRead = 0;
  let totalOutput = 0;
  let totalCostUsd = 0;
  let latestModel = null;
  let latestContext = 0;
  let latestContextWindow = DEFAULT_PRICING.contextWindow;
  let latestCacheHit = null;
  let latestTimestamp = null;
  let firstTimestamp = null;
  const validRates = [];
  const validLatencies = [];
  const sessionModelMap = new Map();
  const sessionToolMap = new Map();

  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    const tsMs = e.created_at ? Date.parse(e.created_at) : NaN;
    if (!Number.isNaN(tsMs)) {
      if (firstTimestamp === null || tsMs < firstTimestamp) firstTimestamp = tsMs;
      if (latestTimestamp === null || tsMs > latestTimestamp) latestTimestamp = tsMs;
    }

    if (e.type === 'USER_INPUT') {
      userTurns++;
      continue;
    }
    if (e.type === 'CHECKPOINT') {
      compactions++;
      continue;
    }
    if (e.type === 'ERROR_MESSAGE') {
      errors++;
      continue;
    }
    if (e.type !== 'PLANNER_RESPONSE') continue;

    const inputTokens = Number(e.input_tokens || 0);
    const cacheReadTokens = Number(e.cache_read_tokens || 0);
    const outputTokens = Number(e.output_tokens || 0);
    const promptTokens = inputTokens + cacheReadTokens;
    const model = e.model || 'unknown';
    const toolNames = extractToolNames(e.tool_calls);
    const toolCount = toolNames.length;
    toolCallsTotal += toolCount;

    for (const tn of toolNames) {
      sessionToolMap.set(tn, (sessionToolMap.get(tn) || 0) + 1);
    }

    const cacheHitRate = promptTokens > 0 ? cacheReadTokens / promptTokens : null;
    const stepCost = estimateCostUsd(model, inputTokens, cacheReadTokens, outputTokens);

    let durationSec = null;
    let effectiveTps = null;
    if (!Number.isNaN(tsMs)) {
      const nextEntry = entries[i + 1];
      // Only derive step throughput when immediately followed by an internal execution/planner event.
      // Exclude USER_INPUT / SYSTEM_MESSAGE / CHECKPOINT / ERROR_MESSAGE so human reading/typing delays
      // or idle waits never pollute model throughput.
      if (nextEntry && (nextEntry.type === 'GENERIC' || nextEntry.type === 'PLANNER_RESPONSE')) {
        const nextTs = nextEntry.created_at ? Date.parse(nextEntry.created_at) : NaN;
        if (!Number.isNaN(nextTs)) {
          const diffSec = (nextTs - tsMs) / 1000;
          if (diffSec >= 1 && diffSec <= 180) {
            durationSec = diffSec;
            if (outputTokens >= 20) {
              effectiveTps = Number((outputTokens / diffSec).toFixed(1));
              validRates.push(effectiveTps);
            }
            validLatencies.push(diffSec);
          }
        }
      }
    }

    totalInput += inputTokens;
    totalCacheRead += cacheReadTokens;
    totalOutput += outputTokens;
    totalCostUsd += stepCost;

    latestModel = model;
    latestContext = promptTokens;
    latestContextWindow = getModelSpec(model).contextWindow;
    latestCacheHit = cacheHitRate;

    const sm = sessionModelMap.get(model) || {
      model,
      requests: 0,
      inputTokens: 0,
      cacheReadTokens: 0,
      outputTokens: 0,
      totalTokens: 0,
      costUsd: 0,
    };
    sm.requests++;
    sm.inputTokens += inputTokens;
    sm.cacheReadTokens += cacheReadTokens;
    sm.outputTokens += outputTokens;
    sm.totalTokens += promptTokens + outputTokens;
    sm.costUsd += stepCost;
    sessionModelMap.set(model, sm);

    steps.push({
      stepIndex: Number(e.step_index ?? i),
      createdAt: e.created_at || null,
      tsMs: Number.isNaN(tsMs) ? null : tsMs,
      dateKey: !Number.isNaN(tsMs) ? toLocalDateKey(tsMs) : null,
      model,
      inputTokens,
      cacheReadTokens,
      outputTokens,
      promptTokens,
      cacheHitRate,
      toolNames,
      toolCount,
      durationSec,
      effectiveTps,
      costUsd: stepCost,
    });
  }

  const totalPrompt = totalInput + totalCacheRead;
  const avgCacheHitRate = totalPrompt > 0 ? totalCacheRead / totalPrompt : null;

  const sessionModels = [...sessionModelMap.values()]
    .map((m) => ({
      ...m,
      requestSharePct: steps.length > 0 ? Number(((m.requests / steps.length) * 100).toFixed(1)) : 0,
      costUsd: Number(m.costUsd.toFixed(4)),
    }))
    .sort((a, b) => b.requests - a.requests);

  const sessionTools = [...sessionToolMap.entries()]
    .map(([name, calls]) => ({
      name,
      category: classifyTool(name),
      calls,
      sharePct: toolCallsTotal > 0 ? Number(((calls / toolCallsTotal) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.calls - a.calls);

  const sessionObj = {
    id: convId,
    title: summary?.title || `Session ${convId.slice(0, 8)}`,
    workspace: summary?.workspace || 'Standalone',
    workspacePath: summary?.workspacePath || '',
    isSubagent: Boolean(summary?.isSubagent),
    fileBytes,
    mtimeMs,
    firstTimestamp,
    latestTimestamp: latestTimestamp || mtimeMs,
    userTurns,
    requests: steps.length,
    toolCallsTotal,
    compactions,
    errors,
    latestModel: latestModel || 'unknown',
    latestContext,
    latestContextWindow,
    contextPct: latestContextWindow > 0 ? Math.min(100, (latestContext / latestContextWindow) * 100) : 0,
    latestCacheHit,
    avgCacheHitRate,
    medianTps: median(validRates),
    latestTps: validRates.length ? validRates[validRates.length - 1] : null,
    medianLatencySec: median(validLatencies),
    totalInput,
    totalCacheRead,
    totalOutput,
    totalTokens: totalInput + totalCacheRead + totalOutput,
    totalCostUsd,
    sessionModels,
    sessionTools,
    steps,
  };

  transcriptCache.set(filePath, {
    mtimeMs,
    size: fileBytes,
    catalogVersion,
    session: sessionObj,
  });

  return sessionObj;
}

function getWindowCutoffMs(windowKey) {
  const now = new Date();
  if (windowKey === 'today') {
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return start.getTime();
  }
  if (windowKey === '7d') return Date.now() - 7 * 86_400_000;
  if (windowKey === '30d') return Date.now() - 30 * 86_400_000;
  return 0;
}

function aggregateWindow(sessions, windowKey) {
  const cutoffMs = getWindowCutoffMs(windowKey);

  let winInput = 0;
  let winCacheRead = 0;
  let winOutput = 0;
  let winCostUsd = 0;
  let winRequests = 0;
  let winToolCalls = 0;
  const winActiveDays = new Set();
  const winActiveSessions = new Set();
  const winModelMap = new Map();
  const winWorkspaceMap = new Map();
  const winToolMap = new Map();
  const winToolCatMap = new Map();
  const winAllRates = [];

  for (const s of sessions) {
    for (const st of s.steps) {
      const ts = st.tsMs ?? s.latestTimestamp ?? 0;
      if (ts < cutoffMs) continue;

      const stepTotal = st.inputTokens + st.cacheReadTokens + st.outputTokens;
      winInput += st.inputTokens;
      winCacheRead += st.cacheReadTokens;
      winOutput += st.outputTokens;
      winCostUsd += st.costUsd;
      winRequests += 1;
      winToolCalls += st.toolCount;
      winActiveSessions.add(s.id);
      const dKey = st.dateKey || toLocalDateKey(ts);
      if (dKey) winActiveDays.add(dKey);
      if (st.effectiveTps !== null) winAllRates.push(st.effectiveTps);

      const mm = winModelMap.get(st.model) || {
        model: st.model,
        requests: 0,
        sessions: new Set(),
        inputTokens: 0,
        cacheReadTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        toolCalls: 0,
        costUsd: 0,
        rates: [],
      };
      mm.requests++;
      mm.sessions.add(s.id);
      mm.inputTokens += st.inputTokens;
      mm.cacheReadTokens += st.cacheReadTokens;
      mm.outputTokens += st.outputTokens;
      mm.totalTokens += stepTotal;
      mm.toolCalls += st.toolCount;
      mm.costUsd += st.costUsd;
      if (st.effectiveTps !== null) mm.rates.push(st.effectiveTps);
      winModelMap.set(st.model, mm);

      const wm = winWorkspaceMap.get(s.workspace) || {
        workspace: s.workspace,
        workspacePath: s.workspacePath || '',
        sessions: new Set(),
        requests: 0,
        toolCalls: 0,
        totalTokens: 0,
        costUsd: 0,
      };
      if (!wm.workspacePath && s.workspacePath) wm.workspacePath = s.workspacePath;
      wm.sessions.add(s.id);
      wm.requests++;
      wm.toolCalls += st.toolCount;
      wm.totalTokens += stepTotal;
      wm.costUsd += st.costUsd;
      winWorkspaceMap.set(s.workspace, wm);

      for (const tn of st.toolNames) {
        const cat = classifyTool(tn);
        const tm = winToolMap.get(tn) || { name: tn, category: cat, calls: 0, sessions: new Set() };
        tm.calls++;
        tm.sessions.add(s.id);
        winToolMap.set(tn, tm);
        winToolCatMap.set(cat, (winToolCatMap.get(cat) || 0) + 1);
      }
    }
  }

  const models = [...winModelMap.values()]
    .map((m) => {
      const prompt = m.inputTokens + m.cacheReadTokens;
      const spec = getModelSpec(m.model);
      return {
        model: m.model,
        requests: m.requests,
        requestSharePct: winRequests > 0 ? Number(((m.requests / winRequests) * 100).toFixed(1)) : 0,
        sessions: m.sessions.size,
        inputTokens: m.inputTokens,
        cacheReadTokens: m.cacheReadTokens,
        outputTokens: m.outputTokens,
        totalTokens: m.totalTokens,
        avgContextPerReq: m.requests > 0 ? Math.round(prompt / m.requests) : 0,
        avgOutputPerReq: m.requests > 0 ? Math.round(m.outputTokens / m.requests) : 0,
        cacheHitPct: prompt > 0 ? Number(((m.cacheReadTokens / prompt) * 100).toFixed(1)) : 0,
        toolCalls: m.toolCalls,
        medianTps: median(m.rates) !== null ? Number(median(m.rates).toFixed(1)) : null,
        costUsd: Number(m.costUsd.toFixed(4)),
        unitPricing: {
          input: spec.input,
          cacheRead: spec.cacheRead,
          output: spec.output,
          contextWindow: spec.contextWindow,
          source: spec.source || 'builtin',
        },
      };
    })
    .sort((a, b) => b.requests - a.requests || b.totalTokens - a.totalTokens);

  const tools = [...winToolMap.values()]
    .map((t) => ({
      name: t.name,
      category: t.category,
      calls: t.calls,
      sessions: t.sessions.size,
      sharePct: winToolCalls > 0 ? Number(((t.calls / winToolCalls) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.calls - a.calls)
    .slice(0, 30);

  const toolCategories = [...winToolCatMap.entries()]
    .map(([category, calls]) => ({
      category,
      calls,
      sharePct: winToolCalls > 0 ? Number(((calls / winToolCalls) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.calls - a.calls);

  const workspaces = [...winWorkspaceMap.values()]
    .map((w) => ({
      workspace: w.workspace,
      workspacePath: w.workspacePath,
      sessions: w.sessions.size,
      requests: w.requests,
      toolCalls: w.toolCalls,
      totalTokens: w.totalTokens,
      costUsd: Number(w.costUsd.toFixed(4)),
    }))
    .sort((a, b) => b.totalTokens - a.totalTokens)
    .slice(0, 20);

  const winPrompt = winInput + winCacheRead;
  return {
    window: windowKey,
    summary: {
      totalTokens: winInput + winCacheRead + winOutput,
      inputTokens: winInput,
      cacheReadTokens: winCacheRead,
      outputTokens: winOutput,
      cacheHitPct: winPrompt > 0 ? Number(((winCacheRead / winPrompt) * 100).toFixed(1)) : 0,
      requests: winRequests,
      toolCalls: winToolCalls,
      avgToolsPerReq: winRequests > 0 ? Number((winToolCalls / winRequests).toFixed(2)) : 0,
      sessions: winActiveSessions.size,
      activeDays: winActiveDays.size,
      medianTps: median(winAllRates) !== null ? Number(median(winAllRates).toFixed(1)) : null,
      costUsd: Number(winCostUsd.toFixed(4)),
    },
    models,
    tools,
    toolCategories,
    workspaces,
  };
}

function serializeActiveSession(s) {
  if (!s) return null;
  const spanMin = s.firstTimestamp && s.latestTimestamp && s.latestTimestamp > s.firstTimestamp
    ? Math.round((s.latestTimestamp - s.firstTimestamp) / 60_000)
    : 0;
  return {
    id: s.id,
    title: s.title,
    workspace: s.workspace,
    workspacePath: s.workspacePath,
    isSubagent: s.isSubagent,
    latestModel: s.latestModel,
    latestContext: s.latestContext,
    latestContextWindow: s.latestContextWindow,
    contextPct: Number(s.contextPct.toFixed(2)),
    latestCacheHit: s.latestCacheHit,
    avgCacheHitRate: s.avgCacheHitRate,
    medianTps: s.medianTps !== null ? Number(s.medianTps.toFixed(1)) : null,
    latestTps: s.latestTps,
    medianLatencySec: s.medianLatencySec !== null ? Number(s.medianLatencySec.toFixed(1)) : null,
    userTurns: s.userTurns,
    requests: s.requests,
    toolCallsTotal: s.toolCallsTotal,
    avgToolsPerReq: s.requests > 0 ? Number((s.toolCallsTotal / s.requests).toFixed(2)) : 0,
    compactions: s.compactions,
    errors: s.errors,
    spanMin,
    totalInput: s.totalInput,
    totalCacheRead: s.totalCacheRead,
    totalOutput: s.totalOutput,
    totalTokens: s.totalTokens,
    totalCostUsd: Number(s.totalCostUsd.toFixed(4)),
    latestTimestamp: s.latestTimestamp,
    sessionModels: s.sessionModels,
    sessionTools: s.sessionTools.slice(0, 20),
    recentSteps: s.steps.slice(-40).map((st) => ({
      stepIndex: st.stepIndex,
      createdAt: st.createdAt,
      model: st.model,
      inputTokens: st.inputTokens,
      cacheReadTokens: st.cacheReadTokens,
      outputTokens: st.outputTokens,
      promptTokens: st.promptTokens,
      cacheHitRate: st.cacheHitRate !== null ? Number((st.cacheHitRate * 100).toFixed(1)) : null,
      toolCount: st.toolCount,
      toolNames: st.toolNames.slice(0, 5),
      durationSec: st.durationSec !== null ? Number(st.durationSec.toFixed(1)) : null,
      effectiveTps: st.effectiveTps,
      costUsd: Number(st.costUsd.toFixed(4)),
    })),
  };
}

export async function collectTelemetry({ window: windowKey = 'all', conversationId = null } = {}) {
  const validWindow = ['today', '7d', '30d', 'all'].includes(windowKey) ? windowKey : 'all';

  const { map: summaries, dbBytes } = readConversationSummaries();
  const brainDir = path.join(AG_DIR, 'brain');

  const sessions = [];
  let transcriptsBytes = 0;
  const activeFilePaths = new Set();

  if (fs.existsSync(brainDir)) {
    let dirs = [];
    try {
      dirs = await fs.promises.readdir(brainDir);
    } catch { /* ignore */ }

    const parsedList = await Promise.all(
      dirs.map(async (d) => {
        const tPath = path.join(brainDir, d, '.system_generated', 'logs', 'transcript.jsonl');
        const parsed = await parseTranscriptFile(d, tPath, summaries.get(d));
        if (parsed) activeFilePaths.add(tPath);
        return parsed;
      })
    );

    for (const parsed of parsedList) {
      if (parsed) {
        transcriptsBytes += parsed.fileBytes;
        sessions.push(parsed);
      }
    }

    // Prune deleted transcripts from incremental cache
    for (const key of transcriptCache.keys()) {
      if (!activeFilePaths.has(key)) transcriptCache.delete(key);
    }
  }

  sessions.sort((a, b) => (b.latestTimestamp || 0) - (a.latestTimestamp || 0));

  // Build 182-day daily series + 24-hour today series
  const heatmapMap = new Map();
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayStartMs = todayStart.getTime();
  const heatmapStartMs = todayStartMs - 181 * 86_400_000;

  const hourlyToday = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    label: `${String(hour).padStart(2, '0')}:00`,
    tokens: 0,
    inputTokens: 0,
    cacheReadTokens: 0,
    outputTokens: 0,
    requests: 0,
    toolCalls: 0,
    costUsd: 0,
  }));

  for (const s of sessions) {
    for (const st of s.steps) {
      const ts = st.tsMs ?? s.latestTimestamp ?? 0;
      const dKey = st.dateKey || toLocalDateKey(ts);
      const stepTotal = st.inputTokens + st.cacheReadTokens + st.outputTokens;

      if (dKey && ts >= heatmapStartMs) {
        const cur = heatmapMap.get(dKey) || {
          date: dKey,
          tokens: 0,
          inputTokens: 0,
          cacheReadTokens: 0,
          outputTokens: 0,
          requests: 0,
          toolCalls: 0,
          sessions: new Set(),
          costUsd: 0,
        };
        cur.tokens += stepTotal;
        cur.inputTokens += st.inputTokens;
        cur.cacheReadTokens += st.cacheReadTokens;
        cur.outputTokens += st.outputTokens;
        cur.requests += 1;
        cur.toolCalls += st.toolCount;
        cur.sessions.add(s.id);
        cur.costUsd += st.costUsd;
        heatmapMap.set(dKey, cur);
      }

      if (ts >= todayStartMs) {
        const h = new Date(ts).getHours();
        if (h >= 0 && h < 24) {
          const hb = hourlyToday[h];
          hb.tokens += stepTotal;
          hb.inputTokens += st.inputTokens;
          hb.cacheReadTokens += st.cacheReadTokens;
          hb.outputTokens += st.outputTokens;
          hb.requests += 1;
          hb.toolCalls += st.toolCount;
          hb.costUsd = Number((hb.costUsd + st.costUsd).toFixed(4));
        }
      }
    }
  }

  const heatmap = [];
  let peakDay = null;
  for (let i = 181; i >= 0; i--) {
    const d = new Date(todayStartMs - i * 86_400_000);
    const key = toLocalDateKey(d);
    const item = heatmapMap.get(key);
    const row = {
      date: key,
      month: d.getMonth() + 1,
      day: d.getDate(),
      dow: d.getDay(),
      tokens: item ? item.tokens : 0,
      inputTokens: item ? item.inputTokens : 0,
      cacheReadTokens: item ? item.cacheReadTokens : 0,
      outputTokens: item ? item.outputTokens : 0,
      requests: item ? item.requests : 0,
      toolCalls: item ? item.toolCalls : 0,
      sessions: item ? item.sessions.size : 0,
      costUsd: item ? Number(item.costUsd.toFixed(4)) : 0,
    };
    heatmap.push(row);
    if (row.tokens > 0 && (!peakDay || row.tokens > peakDay.tokens)) {
      peakDay = { date: row.date, tokens: row.tokens, requests: row.requests };
    }
  }

  // Current streak (consecutive active days ending today or yesterday)
  let streakDays = 0;
  let idx = heatmap.length - 1;
  if (idx >= 0 && heatmap[idx].tokens === 0 && idx > 0 && heatmap[idx - 1].tokens > 0) {
    idx--;
  }
  while (idx >= 0 && heatmap[idx].tokens > 0) {
    streakDays++;
    idx--;
  }

  const windows = {
    today: aggregateWindow(sessions, 'today'),
    '7d': aggregateWindow(sessions, '7d'),
    '30d': aggregateWindow(sessions, '30d'),
    all: aggregateWindow(sessions, 'all'),
  };

  let activeSession = null;
  if (conversationId) {
    activeSession = sessions.find((s) => s.id === conversationId) || null;
  }
  if (!activeSession) {
    activeSession = sessions.find((s) => !s.isSubagent && s.requests > 0) || sessions[0] || null;
  }

  const sessionList = sessions.slice(0, 60).map((s) => ({
    id: s.id,
    title: s.title,
    workspace: s.workspace,
    workspacePath: s.workspacePath,
    isSubagent: s.isSubagent,
    latestModel: s.latestModel,
    modelsUsed: s.sessionModels.map((m) => m.model),
    latestContext: s.latestContext,
    contextPct: Number(s.contextPct.toFixed(1)),
    avgCacheHitRate: s.avgCacheHitRate !== null ? Number((s.avgCacheHitRate * 100).toFixed(1)) : null,
    requests: s.requests,
    toolCallsTotal: s.toolCallsTotal,
    totalTokens: s.totalTokens,
    totalCostUsd: Number(s.totalCostUsd.toFixed(4)),
    latestTimestamp: s.latestTimestamp,
  }));

  return {
    generatedAt: new Date().toISOString(),
    defaultWindow: validWindow,
    storage: {
      totalConversations: sessions.length,
      dbBytes,
      transcriptsBytes,
      agDir: AG_DIR,
    },
    modelCatalog: getModelCatalogSnapshot(),
    activityMeta: {
      streakDays,
      peakDay,
    },
    activeSession: serializeActiveSession(activeSession),
    sessions: sessionList,
    windows,
    hourlyToday,
    heatmap,
  };
}

// =============================================================================
// Reserved Official Antigravity CLI (`agy`) Quota Bridge
// =============================================================================

function findOfficialAgyCli() {
  const candidates = [];
  if (process.env.AGY_CLI_PATH) candidates.push(process.env.AGY_CLI_PATH);
  if (process.platform === 'win32') {
    candidates.push(
      path.join(process.env.LOCALAPPDATA || '', 'agy', 'bin', 'agy.exe'),
      path.join(os.homedir(), '.gemini', 'bin', 'agy.exe'),
      path.join(os.homedir(), '.gemini', 'bin', 'agy.cmd'),
      path.join(os.homedir(), '.local', 'bin', 'agy.exe'),
      path.join(process.env.LOCALAPPDATA || '', 'Programs', 'antigravity-cli', 'agy.exe')
    );
  } else {
    candidates.push(
      path.join(os.homedir(), '.gemini', 'bin', 'agy'),
      path.join(os.homedir(), '.local', 'bin', 'agy'),
      '/usr/local/bin/agy',
      '/opt/homebrew/bin/agy'
    );
  }

  for (const c of candidates) {
    if (c && fs.existsSync(c)) return c;
  }

  const pathEnv = process.env.PATH || '';
  const sep = process.platform === 'win32' ? ';' : ':';
  const names = process.platform === 'win32' ? ['agy.exe', 'agy.cmd', 'agy.bat'] : ['agy'];
  for (const dir of pathEnv.split(sep)) {
    if (!dir) continue;
    for (const n of names) {
      const full = path.join(dir, n);
      if (fs.existsSync(full)) return full;
    }
  }
  return null;
}

function stripAnsi(text) {
  return String(text || '').replace(/\x1B(?:[@-Z\\-_]|\[[0-?]*[ -/]*[@-~])/g, '');
}

function formatResetCountdown(isoStr) {
  if (!isoStr) return null;
  const ms = Date.parse(isoStr);
  if (Number.isNaN(ms) || ms <= 86_400_000) return null; // 1970-01-01 epoch = timer not started (100% full)
  const diffMs = ms - Date.now();
  if (diffMs <= 0) return 'Resetting soon';
  const totalMin = Math.round(diffMs / 60_000);
  const days = Math.floor(totalMin / 1440);
  const hours = Math.floor((totalMin % 1440) / 60);
  const mins = totalMin % 60;
  if (days > 0) return `Resets in ${days}d ${hours}h`;
  if (hours > 0) return `Resets in ${hours}h ${mins}m`;
  return `Resets in ${mins}m`;
}

function parseAgyUsageText(rawText) {
  const clean = stripAnsi(rawText).replace(/\r\n/g, '\n').trim();
  const pools = [];
  const lines = clean.split('\n').map((l) => l.trim()).filter(Boolean);
  for (const line of lines) {
    // Official TSV format: "<Group>\t<Limit Name>\t<Pct>%\t<ResetISO>"
    const cols = line.split('\t').map((c) => c.trim()).filter(Boolean);
    if (cols.length >= 3 && /(\d{1,3}(?:\.\d+)?)\s*%/.test(cols[2])) {
      const pctMatch = cols[2].match(/(\d{1,3}(?:\.\d+)?)\s*%/);
      const pct = Math.min(100, Math.max(0, Number(pctMatch[1])));
      const group = cols[0];
      const limitName = cols[1].replace(/\s+Remaining$/i, '').trim();
      const resetIso = cols[3] || null;
      const resetMs = resetIso ? Date.parse(resetIso) : NaN;
      const hasReset = !Number.isNaN(resetMs) && resetMs > 86_400_000;
      const countdown = hasReset ? formatResetCountdown(resetIso) : null;
      const resetNote = countdown || (pct >= 100 ? 'Full / Ready' : '');
      const label = resetNote ? `${group} · ${limitName} (${resetNote})` : `${group} · ${limitName}`;
      pools.push({
        group,
        limitName,
        label,
        remainingPct: pct,
        resetAt: hasReset ? resetIso : null,
        isFull: !hasReset && pct >= 100,
        resetNote,
        rawLine: line,
      });
      continue;
    }

    // Generic fallback
    const pctMatch = line.match(/(\d{1,3}(?:\.\d+)?)\s*%/);
    if (pctMatch) {
      const pct = Math.min(100, Math.max(0, Number(pctMatch[1])));
      const label = line.replace(pctMatch[0], '').replace(/[│|·•\-–—]+/g, ' ').replace(/\s+/g, ' ').trim();
      if (label && label.length <= 120) {
        pools.push({
          group: label,
          limitName: '',
          label,
          remainingPct: pct,
          resetAt: null,
          isFull: pct >= 100,
          resetNote: '',
          rawLine: line,
        });
      }
    }
  }
  return { clean, pools };
}

function parseAgyUsageJson(rawText) {
  const clean = stripAnsi(rawText).trim();
  const start = clean.indexOf('{');
  const end = clean.lastIndexOf('}');
  if (start === -1 || end <= start) return null;
  let obj;
  try {
    obj = JSON.parse(clean.slice(start, end + 1));
  } catch {
    return null;
  }
  const groups = obj?.command?.data?.groups;
  if (!Array.isArray(groups) || groups.length === 0) return null;

  const pools = [];
  for (const g of groups) {
    const group = String(g?.name || '').trim() || 'Quota';
    const groupDesc = String(g?.description || '').trim();
    const buckets = Array.isArray(g?.buckets) ? g.buckets : [];
    for (const b of buckets) {
      const frac = Number(b?.remaining_fraction);
      if (Number.isNaN(frac)) continue;
      const rawPct = Math.min(100, Math.max(0, frac * 100));
      const pct = rawPct >= 99.95 ? 100 : Number(rawPct.toFixed(1));
      const limitName = String(b?.name || '').replace(/\s+Remaining$/i, '').trim();
      const resetIso = b?.reset_time || null;
      const resetMs = resetIso ? Date.parse(resetIso) : NaN;
      const hasReset = !Number.isNaN(resetMs) && resetMs > 86_400_000;
      const countdown = hasReset ? formatResetCountdown(resetIso) : null;
      const resetNote = countdown || (pct >= 100 ? 'Full / Ready' : '');
      const label = resetNote ? `${group} · ${limitName} (${resetNote})` : `${group} · ${limitName}`;
      pools.push({
        group,
        groupDescription: groupDesc,
        limitName,
        label,
        remainingPct: pct,
        resetAt: hasReset ? resetIso : null,
        isFull: !hasReset && pct >= 100,
        resetNote,
        rawLine: `${group}\t${b?.name || limitName}\t${pct}%\t${resetIso || ''}`,
      });
    }
  }
  const responseText = typeof obj?.response === 'string' && obj.response.trim()
    ? stripAnsi(obj.response).replace(/\r\n/g, '\n').trim()
    : pools.map((p) => p.rawLine).join('\n');
  return { clean: responseText, pools };
}

export function queryOfficialCliQuota() {
  return new Promise((resolve) => {
    const cliPath = findOfficialAgyCli();
    if (!cliPath) {
      resolve({
        ok: false,
        installed: false,
        cliPath: null,
        checkedAt: new Date().toISOString(),
        message: 'Official Antigravity CLI (agy) was not detected on this machine. Install and sign in to agy, then click Refresh Quota to fetch live quota pools without any client injection.',
        hintCommand: 'agy usage --json',
        pools: [],
        rawOutput: '',
      });
      return;
    }

    const isCmd = /\.(cmd|bat)$/i.test(cliPath);
    const cmd = isCmd ? 'cmd.exe' : cliPath;
    const args = isCmd ? ['/d', '/c', cliPath, 'usage', '--json'] : ['usage', '--json'];

    execFile(cmd, args, { timeout: 20_000, maxBuffer: 512 * 1024, windowsHide: true }, (err, stdout, stderr) => {
      const combined = `${stdout || ''}\n${stderr || ''}`.trim();
      const parsed = parseAgyUsageJson(stdout || combined) || parseAgyUsageText(combined);
      if (err && !parsed.clean) {
        resolve({
          ok: false,
          installed: true,
          cliPath,
          checkedAt: new Date().toISOString(),
          message: `Failed to execute official agy usage --json: ${err.message}`,
          hintCommand: 'agy usage --json',
          pools: [],
          rawOutput: parsed.clean,
        });
        return;
      }
      resolve({
        ok: !err || parsed.pools.length > 0,
        installed: true,
        cliPath,
        checkedAt: new Date().toISOString(),
        message: parsed.pools.length > 0
          ? `Parsed ${parsed.pools.length} quota pool(s) from official agy CLI.`
          : 'Executed official agy usage --json. Inspect raw output below (sign in via `agy` in terminal if prompted).',
        hintCommand: 'agy usage --json',
        pools: parsed.pools,
        rawOutput: parsed.clean.slice(0, 6000),
      });
    });
  });
}

export function buildExportReport(data, windowKey = 'all', format = 'markdown') {
  const win = data.windows?.[windowKey] || data.windows?.all;
  const s = win.summary;
  const fmt = format === 'csv' ? 'csv' : 'markdown';

  if (fmt === 'csv') {
    const rows = [
      ['Model', 'Requests', 'RequestSharePct', 'Sessions', 'InputTokens', 'CacheReadTokens', 'CacheHitPct', 'OutputTokens', 'TotalTokens', 'ToolCalls', 'MedianTPS', 'EstCostUSD'],
      ...win.models.map((m) => [
        m.model, m.requests, m.requestSharePct, m.sessions, m.inputTokens, m.cacheReadTokens,
        m.cacheHitPct, m.outputTokens, m.totalTokens, m.toolCalls, m.medianTps ?? '', m.costUsd,
      ]),
    ];
    return rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  }

  const lines = [
    `# AGY Pulse Report (${win.window})`,
    `- Generated: ${data.generatedAt}`,
    `- Total Tokens: ${s.totalTokens.toLocaleString()} (Fresh In ${s.inputTokens.toLocaleString()} / Cache Read ${s.cacheReadTokens.toLocaleString()} / Output ${s.outputTokens.toLocaleString()})`,
    `- Model Requests: ${s.requests} | Tool Calls: ${s.toolCalls} (${s.avgToolsPerReq}/req) | Cache Hit: ${s.cacheHitPct}% | Median TPS: ${s.medianTps ?? '—'} tok/s | Est. API Cost: $${s.costUsd.toFixed(4)}`,
    `- Active Sessions: ${s.sessions} | Active Days: ${s.activeDays}`,
    '',
    '## Model Breakdown',
    '| Model | Requests | Share | Sessions | Fresh In | Cache Read | Cache Hit | Output | Total Tokens | Tool Calls | Est. Cost |',
    '| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...win.models.map(
      (m) => `| ${m.model} | ${m.requests} | ${m.requestSharePct}% | ${m.sessions} | ${m.inputTokens.toLocaleString()} | ${m.cacheReadTokens.toLocaleString()} | ${m.cacheHitPct}% | ${m.outputTokens.toLocaleString()} | ${m.totalTokens.toLocaleString()} | ${m.toolCalls} | $${m.costUsd.toFixed(4)} |`
    ),
    '',
    '## Top Tool Calls',
    '| Tool | Category | Calls | Share | Sessions |',
    '| :--- | :--- | ---: | ---: | ---: |',
    ...win.tools.slice(0, 15).map(
      (t) => `| ${t.name} | ${t.category} | ${t.calls} | ${t.sharePct}% | ${t.sessions} |`
    ),
  ];
  return lines.join('\n');
}
