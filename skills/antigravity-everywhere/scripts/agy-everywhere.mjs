#!/usr/bin/env node
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { pathToFileURL } from 'node:url';

export const PILOT_WINDOW = {
  start: '2026-12-09',
  end: '2027-01-09',
  docsUrl: 'https://aistudio.google.com/docs/google-ai-plan-in-other-apps',
  blogUrl: 'https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/',
  antigravityFaqUrl: 'https://antigravity.google/docs/faq/',
  antigravityAcpUrl: 'https://antigravity.google/docs/ide/extensions/acp/',
};

export const REGISTRY = {
  agy: {
    id: 'agy',
    name: 'Google Antigravity CLI',
    track: 'antigravity',
    binary: 'agy',
    extraPaths: [path.join(os.homedir(), '.local', 'bin', 'agy')],
    versionArgs: ['--version'],
    install: {
      unixUrl: 'https://antigravity.google/cli/install.sh',
      unixShell: 'bash',
      windowsCmd: 'irm https://antigravity.google/cli/install.ps1 | iex',
    },
    login: {
      command: ['agy', 'login'],
      display: 'agy login  (or: agy acp --login)',
      consentApp: 'Google Antigravity',
      notes: 'Uses your Antigravity quota directly. Safe for ACP editors (Zed, JetBrains, VS Code, Xcode, Android Studio, T3 Code) and headless subagent calls (`agy -p`).',
    },
    docsUrl: 'https://antigravity.google/docs/getting-started',
  },
  opencode: {
    id: 'opencode',
    name: 'OpenCode',
    track: 'ultra-pilot',
    binary: 'opencode',
    extraPaths: [
      path.join(os.homedir(), '.opencode', 'bin', 'opencode'),
      path.join(os.homedir(), '.local', 'bin', 'opencode'),
      '/opt/homebrew/bin/opencode',
      '/usr/local/bin/opencode',
    ],
    minVersion: '2.5.0',
    versionArgs: ['--version'],
    install: {
      unixUrl: 'https://opencode.ai/v2/install',
      unixShell: 'bash',
      notes: 'Uses OpenCode v2 installer (opencode.ai/v2/install). Note: opencode.ai/install only installs OpenCode v1 (1.19.x) without v2 Google AI Ultra support.',
    },
    login: {
      command: ['opencode', 'auth', 'login'],
      display: 'opencode auth login  (choose: Google -> Google AI Ultra plan)',
      consentApp: 'OpenCode',
      notes: 'In TUI you can also run /connect. Confirm Google consent screen shows OpenCode, never Antigravity.',
    },
    docsUrl: 'https://opencode.ai',
  },
  openclaw: {
    id: 'openclaw',
    name: 'OpenClaw',
    track: 'ultra-pilot',
    binary: 'openclaw',
    extraPaths: [
      path.join(os.homedir(), '.local', 'bin', 'openclaw'),
      '/opt/homebrew/bin/openclaw',
      '/usr/local/bin/openclaw',
    ],
    minVersion: '2026.12.7',
    versionArgs: ['--version'],
    install: {
      unixUrl: 'https://openclaw.ai/install.sh',
      unixShell: 'bash',
      npmFallback: 'npm install -g openclaw@latest',
    },
    login: {
      command: ['openclaw', 'models', 'auth', 'login', '--provider', 'google', '--set-default'],
      display: 'openclaw models auth login --provider google --set-default',
      consentApp: 'OpenClaw',
      notes: 'Sets google/gemini-4-hydrogen as default on your separate Ultra pilot allowance. Verify with: openclaw models list --provider google',
    },
    docsUrl: 'https://openclaw.ai',
  },
  pi: {
    id: 'pi',
    name: 'Pi (Earendil)',
    track: 'ultra-pilot',
    binary: 'pi',
    extraPaths: [
      path.join(os.homedir(), '.pi', 'bin', 'pi'),
      path.join(os.homedir(), '.local', 'bin', 'pi'),
      '/opt/homebrew/bin/pi',
      '/usr/local/bin/pi',
    ],
    minVersion: '1.0.0',
    versionArgs: ['--version'],
    install: {
      unixUrl: 'https://pi.dev/install.sh',
      unixShell: 'sh',
      npmFallback: 'npm install -g --ignore-scripts @earendil-works/pi-coding-agent',
      windowsCmd: 'irm https://pi.dev/install.ps1 | iex',
      notes: 'Requires Node.js >= 22.19.0. Official shell script prompts interactively; for non-interactive installs use: npm install -g --ignore-scripts @earendil-works/pi-coding-agent',
    },
    login: {
      command: ['pi', 'auth', 'login', 'google-ai-ultra'],
      display: 'pi auth login google-ai-ultra  (or inside TUI: /login -> Google AI Ultra plan)',
      consentApp: 'Pi',
      notes: 'Verify readiness anytime with `pi auth check --provider google-ai-ultra --json`. Confirm consent screen shows Pi, never Antigravity.',
    },
    docsUrl: 'https://pi.dev',
  },
  omp: {
    id: 'omp',
    name: 'omp (Oh-My-Pi / Stencil Labs)',
    track: 'ultra-pilot',
    binary: 'omp',
    extraPaths: [
      path.join(os.homedir(), '.omp', 'bin', 'omp'),
      path.join(os.homedir(), '.local', 'bin', 'omp'),
      '/opt/homebrew/bin/omp',
    ],
    minVersion: '19.4.10',
    versionArgs: ['--version'],
    install: {
      unixUrl: 'https://omp.sh/install',
      unixShell: 'sh',
    },
    login: {
      command: ['omp'],
      display: 'omp  -> inside TUI run: /login  (Google AI Ultra is listed first)',
      consentApp: 'omp',
      interactiveGuideOnly: true,
      notes: 'v19.4.10+ adds native google-ai-ultra provider; v19.4.11+ also supports importing agy sessions via `omp --from-agy`.',
    },
    docsUrl: 'https://stencil.so',
  },
  fx: {
    id: 'fx',
    name: 'fx (Vercel Labs)',
    track: 'ultra-pilot',
    binary: 'fx',
    extraPaths: [
      path.join(os.homedir(), '.fx', 'bin', 'fx'),
      path.join(os.homedir(), '.local', 'bin', 'fx'),
      '/opt/homebrew/bin/fx',
    ],
    versionArgs: ['--version'],
    install: {
      unixUrl: 'https://fx.sh/setup.sh',
      unixShell: 'bash',
    },
    login: {
      command: ['fx', 'login', 'google'],
      display: 'fx login google  (Sign in with Google (AI Ultra))',
      consentApp: 'fx',
      notes: 'Tiny (~7.6 MiB) native Zig binary. After browser OAuth, test one-shot with: fx ask --provider google --model gemini-4-hydrogen "Reply with OK"',
    },
    docsUrl: 'https://fx.sh',
  },
  amp: {
    id: 'amp',
    name: 'Amp (Amp Frontier)',
    track: 'ultra-pilot',
    binary: 'amp',
    extraPaths: [
      path.join(os.homedir(), '.amp', 'bin', 'amp'),
      path.join(os.homedir(), '.local', 'bin', 'amp'),
      '/opt/homebrew/bin/amp',
    ],
    versionArgs: ['--version'],
    install: {
      unixUrl: 'https://ampcode.com/install.sh',
      unixShell: 'bash',
      npmFallback: 'npm install -g @ampcode/cli',
    },
    login: {
      command: ['amp', 'login'],
      display: 'amp login  (then open Amp provider settings -> select Google AI Ultra plan)',
      consentApp: 'Amp',
      notes: 'Connect your personal Google AI Ultra account inside Amp model provider settings.',
    },
    docsUrl: 'https://ampcode.com',
  },
  hermes: {
    id: 'hermes',
    name: 'Hermes Agent (Nous Research)',
    track: 'ultra-pilot',
    binary: 'hermes',
    extraPaths: [
      path.join(os.homedir(), '.local', 'bin', 'hermes'),
      path.join(os.homedir(), '.hermes', 'bin', 'hermes'),
      '/opt/homebrew/bin/hermes',
    ],
    versionArgs: ['--version'],
    install: {
      unixUrl: 'https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh',
      unixShell: 'bash',
    },
    login: {
      command: ['hermes', 'model'],
      display: 'hermes model  -> Google (Google AI Ultra plan or Gemini API key) -> Sign in with Google (AI Ultra)',
      consentApp: 'Hermes Agent',
      notes: 'Preselects Gemini 4 Hydrogen after browser OAuth; chat with `hermes chat`.',
    },
    docsUrl: 'https://hermesagent.com',
  },
};

export const PILOT_IDS = ['opencode', 'openclaw', 'pi', 'omp', 'fx', 'amp', 'hermes'];

export const UNSAFE_PLUGIN_PATTERNS = [
  /antigravity[-_.]?(auth|oauth|proxy|bridge|token)/i,
  /opencode[-_.]?antigravity/i,
  /google[-_.]?antigravity[-_.]?auth/i,
  /gemini[-_.]?cli[-_.]?oauth/i,
];

export function parseVersion(raw) {
  if (!raw) return null;
  const match = String(raw).match(/(\d{1,4})\.(\d{1,4})\.(\d{1,4})/);
  if (!match) return null;
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    raw: `${match[1]}.${match[2]}.${match[3]}`,
  };
}

export function compareSemver(a, b) {
  const va = typeof a === 'string' ? parseVersion(a) : a;
  const vb = typeof b === 'string' ? parseVersion(b) : b;
  if (!va || !vb) return 0;
  if (va.major !== vb.major) return va.major - vb.major;
  if (va.minor !== vb.minor) return va.minor - vb.minor;
  return va.patch - vb.patch;
}

export function stripJsonCommentsAndTrailingCommas(input) {
  let out = '';
  let inString = false;
  let escaped = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    const next = input[i + 1];

    if (inLineComment) {
      if (ch === '\n') {
        inLineComment = false;
        out += ch;
      }
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i += 1;
      }
      continue;
    }
    if (inString) {
      out += ch;
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
      continue;
    }
    if (ch === '/' && next === '/') {
      inLineComment = true;
      i += 1;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i += 1;
      continue;
    }
    out += ch;
  }

  return out.replace(/,\s*([}\]])/g, '$1');
}

export function detectUnsafePlugins(configObj) {
  if (!configObj || typeof configObj !== 'object') return [];
  const candidates = [];
  for (const key of ['plugin', 'plugins', 'extensions']) {
    const val = configObj[key];
    if (Array.isArray(val)) {
      for (const item of val) {
        if (typeof item === 'string') candidates.push(item);
        else if (item && typeof item === 'object' && typeof item.name === 'string') candidates.push(item.name);
      }
    } else if (val && typeof val === 'object') {
      candidates.push(...Object.keys(val));
    }
  }
  return candidates.filter((entry) => UNSAFE_PLUGIN_PATTERNS.some((re) => re.test(entry)));
}

export function resolveAcpPath(editor, homeDir = os.homedir(), platform = process.platform) {
  switch (editor) {
    case 'zed':
      return path.join(homeDir, '.config', 'zed', 'settings.json');
    case 'jetbrains':
      return path.join(homeDir, '.jetbrains', 'acp.json');
    case 'vscode':
      if (platform === 'darwin') {
        return path.join(homeDir, 'Library', 'Application Support', 'Code', 'User', 'settings.json');
      }
      if (platform === 'win32') {
        return path.join(homeDir, 'AppData', 'Roaming', 'Code', 'User', 'settings.json');
      }
      return path.join(homeDir, '.config', 'Code', 'User', 'settings.json');
    default:
      return null;
  }
}

export function mergeAcpConfig(editor, existingRaw, agyAbsPath) {
  const trimmed = (existingRaw || '').trim();
  const base = trimmed ? JSON.parse(stripJsonCommentsAndTrailingCommas(trimmed)) : {};
  if (!base || typeof base !== 'object' || Array.isArray(base)) {
    throw new Error(`Expected JSON object for ${editor} config`);
  }

  const next = structuredClone(base);
  if (editor === 'zed') {
    next.agent_servers = {
      ...(next.agent_servers && typeof next.agent_servers === 'object' ? next.agent_servers : {}),
      Antigravity: {
        type: 'custom',
        command: agyAbsPath,
        args: ['acp'],
      },
    };
  } else if (editor === 'jetbrains') {
    next.agent_servers = {
      ...(next.agent_servers && typeof next.agent_servers === 'object' ? next.agent_servers : {}),
      Antigravity: {
        command: agyAbsPath,
        args: ['acp'],
      },
    };
  } else if (editor === 'vscode') {
    next['acp.agents'] = {
      ...(next['acp.agents'] && typeof next['acp.agents'] === 'object' ? next['acp.agents'] : {}),
      Antigravity: {
        command: agyAbsPath,
        args: ['acp'],
      },
    };
  } else {
    throw new Error(`Unsupported file-based ACP editor: ${editor}`);
  }
  return `${JSON.stringify(next, null, 2)}\n`;
}

export function findAllBinaries(entry) {
  const seen = new Set();
  const candidates = [];
  const whichCmd = process.platform === 'win32' ? 'where' : 'which';
  const res = spawnSync(whichCmd, ['-a', entry.binary], { encoding: 'utf8', timeout: 3000 });
  if (res.status === 0 && res.stdout.trim()) {
    for (const line of res.stdout.trim().split(/\r?\n/)) {
      const trimmed = line.trim();
      if (trimmed && !seen.has(trimmed)) {
        seen.add(trimmed);
        candidates.push({ path: trimmed, fromPath: true });
      }
    }
  }
  for (const candidate of entry.extraPaths || []) {
    if (seen.has(candidate)) continue;
    try {
      fs.accessSync(candidate, fs.constants.X_OK);
      seen.add(candidate);
      candidates.push({ path: candidate, fromPath: false });
    } catch {
      // continue
    }
  }
  return candidates;
}

export function pickBestBinary(candidatesWithVersions) {
  if (!candidatesWithVersions || candidatesWithVersions.length === 0) {
    return { best: null, pathShadowedBy: null };
  }
  const pathFirst = candidatesWithVersions.find((c) => c.fromPath) || null;
  const sorted = [...candidatesWithVersions].sort((a, b) => {
    const va = a.version?.parsed;
    const vb = b.version?.parsed;
    if (va && vb) return compareSemver(vb, va);
    if (vb) return 1;
    if (va) return -1;
    return 0;
  });
  const best = sorted[0];
  let pathShadowedBy = null;
  if (
    pathFirst &&
    best &&
    pathFirst.path !== best.path &&
    pathFirst.version?.parsed &&
    best.version?.parsed &&
    compareSemver(best.version.parsed, pathFirst.version.parsed) > 0
  ) {
    pathShadowedBy = pathFirst;
  }
  return { best, pathShadowedBy };
}

export function inspectBinary(entry) {
  const found = findAllBinaries(entry).map((c) => ({
    ...c,
    version: getBinaryVersion(c.path, entry.versionArgs),
  }));
  return pickBestBinary(found);
}

export function findBinary(entry) {
  return inspectBinary(entry).best?.path || null;
}

export function getBinaryVersion(binPath, versionArgs = ['--version']) {
  const res = spawnSync(binPath, versionArgs, { encoding: 'utf8', timeout: 15000 });
  const combined = `${res.stdout || ''}\n${res.stderr || ''}`.trim();
  if (!combined) return null;
  const firstLine = combined.split(/\r?\n/)[0].trim();
  return { line: firstLine, parsed: parseVersion(combined) };
}

function inspectAgyQuota(agyPath) {
  if (!agyPath) return { ok: false, summary: 'agy not installed' };
  const res = spawnSync(agyPath, ['usage', '--json'], { encoding: 'utf8', timeout: 15000 });
  if (res.status !== 0) {
    return { ok: false, summary: (res.stderr || res.stdout || 'not signed in').trim().slice(0, 140) };
  }
  try {
    const data = JSON.parse(res.stdout);
    const groups = data?.command?.data?.groups || [];
    const parts = groups.map((g) => {
      const buckets = (g.buckets || []).map((b) => {
        const pct = typeof b.remaining_fraction === 'number' ? `${Math.round(b.remaining_fraction * 100)}%` : '?';
        return `${b.window}:${pct}`;
      });
      return `${g.name} [${buckets.join(', ')}]`;
    });
    return { ok: true, summary: parts.join(' | ') || 'authenticated' };
  } catch {
    return { ok: true, summary: 'authenticated (non-JSON output)' };
  }
}

function scanLocalConfigsForUnsafePlugins(homeDir = os.homedir()) {
  const files = [
    path.join(homeDir, '.config', 'opencode', 'opencode.json'),
    path.join(homeDir, '.config', 'opencode', 'opencode.jsonc'),
    path.join(homeDir, '.opencode', 'opencode.json'),
  ];
  const findings = [];
  for (const file of files) {
    if (!fs.existsSync(file)) continue;
    try {
      const raw = fs.readFileSync(file, 'utf8');
      const parsed = JSON.parse(stripJsonCommentsAndTrailingCommas(raw));
      const unsafe = detectUnsafePlugins(parsed);
      if (unsafe.length > 0) {
        findings.push({ file, plugins: unsafe });
      }
    } catch {
      // ignore unparseable user file
    }
  }
  return findings;
}

function checkAcpEditorStatus(homeDir = os.homedir()) {
  const results = [];
  for (const editor of ['zed', 'jetbrains', 'vscode']) {
    const file = resolveAcpPath(editor, homeDir);
    if (!file || !fs.existsSync(file)) {
      results.push({ editor, file, configured: false, reason: 'config file not present' });
      continue;
    }
    try {
      const parsed = JSON.parse(stripJsonCommentsAndTrailingCommas(fs.readFileSync(file, 'utf8')));
      const hasAgy =
        editor === 'vscode'
          ? Boolean(parsed?.['acp.agents']?.Antigravity)
          : Boolean(parsed?.agent_servers?.Antigravity);
      results.push({ editor, file, configured: hasAgy, reason: hasAgy ? 'registered' : 'Antigravity not registered' });
    } catch {
      results.push({ editor, file, configured: false, reason: 'could not parse JSON' });
    }
  }
  return results;
}

function cmdDoctor(jsonMode = false) {
  const agyPath = findBinary(REGISTRY.agy);
  const agyVer = agyPath ? getBinaryVersion(agyPath, REGISTRY.agy.versionArgs) : null;
  const agyQuota = inspectAgyQuota(agyPath);

  const agents = PILOT_IDS.map((id) => {
    const entry = REGISTRY[id];
    const { best, pathShadowedBy } = inspectBinary(entry);
    const binPath = best?.path || null;
    const ver = best?.version || null;
    let status = 'missing';
    let note = '';
    if (binPath) {
      if (entry.minVersion && ver?.parsed && compareSemver(ver.parsed, entry.minVersion) < 0) {
        status = 'outdated';
        note = `needs >= ${entry.minVersion} for official Google AI Ultra pilot`;
      } else {
        status = 'installed';
        note = entry.minVersion && !ver?.parsed ? `verify version >= ${entry.minVersion}` : 'ready for official Ultra login';
      }
      if (pathShadowedBy) {
        note += ` | PATH WARNING: ${pathShadowedBy.path} (${pathShadowedBy.version?.line}) shadows ${binPath} (${ver?.line}); put ${path.dirname(binPath)} first in PATH`;
      }
    }
    return {
      id,
      name: entry.name,
      status,
      path: binPath,
      version: ver?.line || null,
      minVersion: entry.minVersion || null,
      pathShadowedBy: pathShadowedBy ? { path: pathShadowedBy.path, version: pathShadowedBy.version?.line } : null,
      note,
    };
  });

  const unsafeFindings = scanLocalConfigsForUnsafePlugins();
  const acpStatus = checkAcpEditorStatus();

  const report = {
    pilotWindow: `${PILOT_WINDOW.start} .. ${PILOT_WINDOW.end}`,
    antigravity: {
      installed: Boolean(agyPath),
      path: agyPath,
      version: agyVer?.line || null,
      quota: agyQuota,
    },
    pilotAgents: agents,
    acpEditors: acpStatus,
    unsafePluginWarnings: unsafeFindings,
  };

  if (jsonMode) {
    console.log(JSON.stringify(report, null, 2));
    return 0;
  }

  console.log('=== Antigravity Everywhere · Doctor ===');
  console.log(`Google AI Ultra Pilot Window: ${PILOT_WINDOW.start} -> ${PILOT_WINDOW.end} (personal @gmail.com Ultra only)`);
  console.log('');
  console.log('[1] Track B · Google Antigravity CLI (ACP & Headless `agy -p`)');
  if (agyPath) {
    console.log(`  OK  agy -> ${agyPath} (${agyVer?.line || 'unknown version'})`);
    console.log(`      quota: ${agyQuota.ok ? agyQuota.summary : `NOT READY (${agyQuota.summary})`}`);
  } else {
    console.log('  MISS agy -> run: node scripts/agy-everywhere.mjs install agy');
  }

  console.log('');
  console.log('[2] Track A · Official Google AI Ultra Pilot Agents (7 eligible apps)');
  for (const a of agents) {
    const tag = a.status === 'installed' ? 'OK  ' : a.status === 'outdated' ? 'UPGD' : 'MISS';
    const detail = a.path ? `${a.path} (${a.version || 'version unknown'})` : 'not installed';
    console.log(`  ${tag} ${a.id.padEnd(9)} ${detail}${a.note ? `  -- ${a.note}` : ''}`);
  }

  console.log('');
  console.log('[3] ACP Editor Integrations (`agy acp`)');
  for (const e of acpStatus) {
    const tag = e.configured ? 'OK  ' : 'NONE';
    console.log(`  ${tag} ${e.editor.padEnd(10)} ${e.reason} (${e.file})`);
  }
  console.log('  INFO gui-only   Xcode, Android Studio, T3 Code -> run `acp <name>` for exact steps');

  console.log('');
  console.log('[4] TOS Safety Check (No Antigravity OAuth Token Bridges)');
  if (unsafeFindings.length === 0) {
    console.log('  OK   No suspicious third-party Antigravity OAuth bridge plugins detected.');
  } else {
    for (const f of unsafeFindings) {
      console.log(`  WARN ${f.file}: detected ${f.plugins.join(', ')} -- REMOVE to avoid Antigravity suspension!`);
    }
  }
  return 0;
}

async function downloadAndRunOfficialInstaller(entry, dryRun = false) {
  if (process.platform === 'win32') {
    if (entry.install.windowsCmd) {
      console.log(`[windows] Official PowerShell command for ${entry.name}:`);
      console.log(`  ${entry.install.windowsCmd}`);
      return 0;
    }
    if (entry.install.npmFallback) {
      console.log(`[windows] Recommended npm install for ${entry.name}:`);
      console.log(`  ${entry.install.npmFallback}`);
      return 0;
    }
    console.log(`[windows] Use WSL2 or visit ${entry.docsUrl} for ${entry.name}.`);
    return 0;
  }

  const url = entry.install.unixUrl;
  const shell = entry.install.unixShell || 'bash';
  if (dryRun) {
    console.log(`[dry-run] Would download official installer for ${entry.name}:`);
    console.log(`  Source URL : ${url}`);
    console.log(`  Shell      : ${shell} <downloaded-temp-script>`);
    if (entry.install.notes) console.log(`  Note       : ${entry.install.notes}`);
    return 0;
  }

  console.log(`[install] Downloading official installer for ${entry.name} from ${url} ...`);
  const resp = await fetch(url, {
    redirect: 'follow',
    headers: { 'User-Agent': 'antigravity-everywhere/0.1.0' },
  });
  if (!resp.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${resp.status}`);
  }
  const scriptText = await resp.text();
  if (!scriptText.trim() || !scriptText.trimStart().startsWith('#!')) {
    throw new Error(`Unexpected installer payload from ${url} (missing shell shebang). Aborting.`);
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `agy-everywhere-${entry.id}-`));
  const scriptPath = path.join(tmpDir, 'install.sh');
  try {
    fs.writeFileSync(scriptPath, scriptText, { mode: 0o700 });
    console.log(`[install] Verified script (${scriptText.length} bytes, final URL: ${resp.url}). Executing with ${shell}...`);
    const result = spawnSync(shell, [scriptPath], { stdio: 'inherit', env: process.env });
    if (result.status !== 0) {
      throw new Error(`${entry.name} installer exited with code ${result.status}`);
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  const { best, pathShadowedBy } = inspectBinary(entry);
  const binPath = best?.path || null;
  const ver = best?.version || null;
  console.log(`[install] Done: ${entry.name} -> ${binPath || 'restart shell to refresh PATH'} (${ver?.line || 'installed'})`);
  if (pathShadowedBy) {
    console.log(`[install] PATH WARNING: Older binary ${pathShadowedBy.path} (${pathShadowedBy.version?.line}) appears earlier in PATH.`);
    console.log(`          Fix: export PATH="${path.dirname(binPath)}:$PATH"  (or uninstall the older Homebrew copy)`);
  }
  return 0;
}

async function cmdInstall(target, flags) {
  if (!target) {
    console.error('Usage: agy-everywhere install <agy|opencode|openclaw|pi|omp|fx|amp|hermes|all-pilot> [--dry-run]');
    return 2;
  }
  const targets = target === 'all-pilot' ? PILOT_IDS : [target];
  for (const id of targets) {
    if (!REGISTRY[id]) {
      console.error(`Unknown target: ${id}. Valid targets: ${Object.keys(REGISTRY).join(', ')}, all-pilot`);
      return 2;
    }
  }
  for (const id of targets) {
    await downloadAndRunOfficialInstaller(REGISTRY[id], flags.dryRun);
  }
  return 0;
}

function cmdLogin(target, flags) {
  const entry = REGISTRY[target];
  if (!entry) {
    console.error(`Unknown target: ${target}. Valid targets: ${Object.keys(REGISTRY).join(', ')}`);
    return 2;
  }
  const binPath = findBinary(entry);
  console.log(`=== Sign In · ${entry.name} ===`);
  if (entry.track === 'ultra-pilot') {
    console.log('Track      : Official Google AI Ultra 30-day Pilot (separate monthly allowance, zero impact on Antigravity)');
    console.log(`Consent App: Verify browser consent screen shows "${entry.login.consentApp}", NEVER "Antigravity".`);
    console.log('Eligibility: Personal @gmail.com Google AI Ultra subscriber (no shared family members, no Workspace/Pro).');
    console.log('Data Terms : Unpaid Services terms apply (do not send confidential enterprise code; use paid API key for work).');
    console.log('Renewal    : Device-bound OAuth grant; re-authorize every 7 days. Never copy credentials across machines.');
  } else {
    console.log('Track      : Official Google Antigravity CLI');
  }
  console.log(`Command    : ${entry.login.display}`);
  if (entry.login.notes) console.log(`Notes      : ${entry.login.notes}`);

  if (!binPath) {
    console.error(`\nBinary "${entry.binary}" is not installed yet. Run:\n  node scripts/agy-everywhere.mjs install ${entry.id}`);
    return 1;
  }
  if (flags.dryRun || entry.login.interactiveGuideOnly) {
    if (entry.login.interactiveGuideOnly) {
      console.log(`\nRun \`${entry.binary}\` in your interactive terminal and follow the command above.`);
    }
    return 0;
  }

  console.log(`\nLaunching: ${binPath} ${entry.login.command.slice(1).join(' ')}\n`);
  const child = spawn(binPath, entry.login.command.slice(1), { stdio: 'inherit' });
  return new Promise((resolve) => {
    child.on('exit', (code) => resolve(code ?? 0));
    child.on('error', (err) => {
      console.error(err.message);
      resolve(1);
    });
  });
}

function cmdAcp(editor, flags) {
  const agyPath = findBinary(REGISTRY.agy) || path.join(os.homedir(), '.local', 'bin', 'agy');
  if (!editor) {
    console.error('Usage: agy-everywhere acp <zed|jetbrains|vscode|xcode|android-studio|t3-code|all> [--apply|--dry-run]');
    return 2;
  }

  const guiGuides = {
    xcode: [
      '1. Open Xcode -> Settings -> Intelligence -> Agents -> Add an Agent',
      `2. Command   : ${agyPath}`,
      '3. Arguments : acp',
    ],
    'android-studio': [
      '1. Open Android Studio -> AI / Agent panel -> ACP Registry',
      '2. Select official Google Antigravity from the ACP Registry and sign in.',
    ],
    't3-code': [
      '1. Open T3 Code -> Settings -> Providers -> Antigravity',
      '2. Toggle Enable (T3 Code uses official `agy acp` over your Antigravity quota directly).',
      '3. Click Sign in with your Google Account.',
    ],
  };

  if (guiGuides[editor]) {
    console.log(`=== Antigravity ACP Setup · ${editor} ===`);
    for (const line of guiGuides[editor]) console.log(line);
    return 0;
  }

  const targets = editor === 'all' ? ['zed', 'jetbrains', 'vscode'] : [editor];
  for (const t of targets) {
    const file = resolveAcpPath(t);
    if (!file) {
      console.error(`Unsupported editor: ${t}`);
      return 2;
    }
    const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
    const merged = mergeAcpConfig(t, existing, agyPath);

    if (!flags.apply || flags.dryRun) {
      console.log(`[dry-run] Target file: ${file}`);
      console.log(merged);
      console.log(`Pass --apply to write (with automatic .bak backup).`);
      continue;
    }

    fs.mkdirSync(path.dirname(file), { recursive: true });
    if (fs.existsSync(file)) {
      const backup = `${file}.bak.${Date.now()}`;
      fs.copyFileSync(file, backup);
      console.log(`[acp] Backed up existing config -> ${backup}`);
    }
    fs.writeFileSync(file, merged, 'utf8');
    console.log(`[acp] Updated ${t} config -> ${file} (command: ${agyPath}, args: ["acp"])`);
  }
  return 0;
}

function cmdVerify(target) {
  const id = target || 'agy';
  const entry = REGISTRY[id];
  if (!entry) {
    console.error(`Unknown verify target: ${id}`);
    return 2;
  }
  const binPath = findBinary(entry);
  if (!binPath) {
    console.error(`FAIL: ${entry.name} (${entry.binary}) is not installed.`);
    return 1;
  }
  const ver = getBinaryVersion(binPath, entry.versionArgs);
  console.log(`[verify] ${entry.name}: ${binPath} (${ver?.line || 'unknown version'})`);

  if (id === 'agy') {
    const acpHelp = spawnSync(binPath, ['acp', '--help'], { encoding: 'utf8', timeout: 8000 });
    console.log(`  ACP support  : ${acpHelp.status === 0 ? 'PASS (`agy acp` available)' : 'FAIL'}`);
    const quota = inspectAgyQuota(binPath);
    console.log(`  Auth & Quota : ${quota.ok ? `PASS (${quota.summary})` : `FAIL (${quota.summary})`}`);
    let headless = null;
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      headless = spawnSync(
        binPath,
        ['-p', 'Reply with exactly one word: OK', '--disable-slash-commands', '--output-format', 'text'],
        { encoding: 'utf8', timeout: 45000 }
      );
      if (headless.status === 0 && (headless.stdout || '').trim().length > 0) break;
    }
    const out = (headless.stdout || '').trim();
    const okHeadless = headless.status === 0 && out.length > 0;
    console.log(`  Headless -p  : ${okHeadless ? `PASS ("${out.slice(0, 60)}")` : `FAIL (exit ${headless.status}: ${(headless.stderr || out).trim().slice(0, 120)})`}`);
    return acpHelp.status === 0 && quota.ok && okHeadless ? 0 : 1;
  }

  if (id === 'fx') {
    const st = spawnSync(binPath, ['status', '--json'], { encoding: 'utf8', timeout: 10000 });
    let authState = 'unknown';
    try {
      const parsed = JSON.parse(st.stdout || '{}');
      authState = parsed.auth || 'unknown';
    } catch {
      // ignore
    }
    console.log(`  fx status    : auth=${authState}`);
    const ask = spawnSync(
      binPath,
      ['--provider', 'google', '--model', 'gemini-4-hydrogen', 'ask', 'Reply with exactly one word: OK'],
      { encoding: 'utf8', timeout: 45000 }
    );
    const out = (ask.stdout || '').trim();
    const okAsk = ask.status === 0 && out.length > 0;
    console.log(`  Gemini 4 Ask : ${okAsk ? `PASS ("${out.slice(0, 80)}")` : `PENDING/FAIL (${(ask.stderr || out).trim().slice(0, 140)})`}`);
    return okAsk ? 0 : 1;
  }

  if (entry.minVersion && ver?.parsed && compareSemver(ver.parsed, entry.minVersion) < 0) {
    console.error(`  FAIL: version ${ver.parsed.raw} is older than required ${entry.minVersion} for Google AI Ultra pilot.`);
    return 1;
  }

  if (id === 'pi') {
    const chk = spawnSync(binPath, ['auth', 'check', '--provider', 'google-ai-ultra', '--json'], { encoding: 'utf8', timeout: 10000 });
    const raw = (chk.stdout || chk.stderr || '').trim();
    console.log(`  Pi Auth Check: ${raw}`);
    return chk.status === 0 ? 0 : 1;
  }

  if (id === 'opencode') {
    const authRes = spawnSync(binPath, ['auth', 'list'], { encoding: 'utf8', timeout: 10000 });
    const text = `${authRes.stdout || ''}\n${authRes.stderr || ''}`.trim();
    console.log(text);
    const hasGoogle = /google/i.test(text);
    console.log(`  Google Auth  : ${hasGoogle ? 'PASS (Google credential found)' : 'PENDING (run `opencode auth login` -> Google AI Ultra plan)'}`);
    return hasGoogle ? 0 : 1;
  }

  if (id === 'openclaw') {
    const res = spawnSync(binPath, ['models', 'list', '--provider', 'google'], { encoding: 'utf8', timeout: 15000 });
    const text = `${res.stdout || ''}\n${res.stderr || ''}`.trim();
    console.log(text.split(/\r?\n/).slice(0, 20).join('\n'));
    return res.status === 0 ? 0 : 1;
  }

  console.log(`  Binary Check : PASS. Complete interactive login via: ${entry.login.display}`);
  return 0;
}

function printHelp() {
  console.log(`antigravity-everywhere · One-command setup for Antigravity & Google AI Ultra Pilot

Usage:
  node scripts/agy-everywhere.mjs doctor [--json]
  node scripts/agy-everywhere.mjs install <agy|opencode|openclaw|pi|omp|fx|amp|hermes|all-pilot> [--dry-run]
  node scripts/agy-everywhere.mjs login <agy|opencode|openclaw|pi|omp|fx|amp|hermes> [--dry-run]
  node scripts/agy-everywhere.mjs acp <zed|jetbrains|vscode|xcode|android-studio|t3-code|all> [--apply|--dry-run]
  node scripts/agy-everywhere.mjs verify [agy|opencode|openclaw|pi|omp|fx|amp|hermes]

Official links:
  Pilot guide : ${PILOT_WINDOW.docsUrl}
  ACP editors : ${PILOT_WINDOW.antigravityAcpUrl}
  TOS / FAQ   : ${PILOT_WINDOW.antigravityFaqUrl}
`);
}

export async function runCli(argv = process.argv.slice(2)) {
  const args = argv;
  const cmd = args[0];
  const flags = {
    dryRun: args.includes('--dry-run'),
    apply: args.includes('--apply'),
    json: args.includes('--json'),
  };
  const positional = args.filter((a) => !a.startsWith('--'));
  const target = positional[1];

  if (!cmd || cmd === '-h' || cmd === '--help' || cmd === 'help') {
    printHelp();
    process.exit(0);
  }

  let code = 0;
  try {
    if (cmd === 'doctor') code = cmdDoctor(flags.json);
    else if (cmd === 'install') code = await cmdInstall(target, flags);
    else if (cmd === 'login') code = await cmdLogin(target, flags);
    else if (cmd === 'acp') code = cmdAcp(target, flags);
    else if (cmd === 'verify') code = cmdVerify(target);
    else {
      console.error(`Unknown command: ${cmd}`);
      printHelp();
      code = 2;
    }
  } catch (err) {
    console.error(`[error] ${err.message}`);
    code = 1;
  }
  process.exit(code);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runCli();
}
