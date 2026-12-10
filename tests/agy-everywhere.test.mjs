import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  PILOT_IDS,
  REGISTRY,
  compareSemver,
  detectUnsafePlugins,
  mergeAcpConfig,
  parseVersion,
  pickBestBinary,
  resolveAcpPath,
  stripJsonCommentsAndTrailingCommas,
} from '../scripts/agy-everywhere.mjs';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI_PATH = path.join(REPO_ROOT, 'scripts', 'agy-everywhere.mjs');

test('registry defines agy plus all 7 official Google AI Ultra pilot agents with HTTPS installers', () => {
  assert.equal(PILOT_IDS.length, 7);
  assert.deepEqual(PILOT_IDS, ['opencode', 'openclaw', 'pi', 'omp', 'fx', 'amp', 'hermes']);

  for (const id of ['agy', ...PILOT_IDS]) {
    const entry = REGISTRY[id];
    assert.ok(entry, `missing registry entry for ${id}`);
    assert.ok(entry.install.unixUrl.startsWith('https://'), `${id} installer URL must be HTTPS`);
    assert.ok(entry.login.display, `${id} must declare login display instructions`);
    assert.ok(entry.login.consentApp, `${id} must declare consent screen app name`);
  }
});

test('parseVersion and compareSemver handle standard and calver formats', () => {
  assert.equal(parseVersion('opencode 1.2.27').raw, '1.2.27');
  assert.equal(parseVersion('v2.5.1 (2026-12-09)').raw, '2.5.1');
  assert.ok(compareSemver('1.2.27', '2.5.0') < 0);
  assert.ok(compareSemver('2.5.1', '2.5.0') > 0);
  assert.ok(compareSemver('2026.12.7', '2026.12.7') === 0);
  assert.ok(compareSemver('19.4.11', '19.4.10') > 0);
});

test('detectUnsafePlugins flags legacy Antigravity OAuth token bridges while ignoring clean configs', () => {
  const clean = { $schema: 'https://opencode.ai/config.json', mcp: { github: {} }, plugin: ['custom-theme'] };
  assert.deepEqual(detectUnsafePlugins(clean), []);

  const risky = {
    plugin: ['opencode-antigravity-auth@1.0.0', 'safe-formatter', 'gemini-cli-oauth-bridge'],
  };
  const flagged = detectUnsafePlugins(risky);
  assert.equal(flagged.length, 2);
  assert.ok(flagged.includes('opencode-antigravity-auth@1.0.0'));
  assert.ok(flagged.includes('gemini-cli-oauth-bridge'));
});

test('stripJsonCommentsAndTrailingCommas preserves URLs inside strings', () => {
  const raw = `{
    // editor settings
    "homepage": "https://antigravity.google/docs/ide/extensions/acp",
    /* block comment */
    "theme": "One Dark",
  }`;
  const parsed = JSON.parse(stripJsonCommentsAndTrailingCommas(raw));
  assert.equal(parsed.homepage, 'https://antigravity.google/docs/ide/extensions/acp');
  assert.equal(parsed.theme, 'One Dark');
});

test('mergeAcpConfig preserves existing keys and registers Antigravity for zed, jetbrains, and vscode', () => {
  const agyPath = '/Users/demo/.local/bin/agy';

  const zedOut = JSON.parse(mergeAcpConfig('zed', '{"theme": "Ayu", "agent_servers": {"Other": {"command": "other"}}}', agyPath));
  assert.equal(zedOut.theme, 'Ayu');
  assert.equal(zedOut.agent_servers.Other.command, 'other');
  assert.deepEqual(zedOut.agent_servers.Antigravity, { type: 'custom', command: agyPath, args: ['acp'] });

  const jbOut = JSON.parse(mergeAcpConfig('jetbrains', '', agyPath));
  assert.deepEqual(jbOut.agent_servers.Antigravity, { command: agyPath, args: ['acp'] });

  const vsOut = JSON.parse(mergeAcpConfig('vscode', '{"editor.fontSize": 14}', agyPath));
  assert.equal(vsOut['editor.fontSize'], 14);
  assert.deepEqual(vsOut['acp.agents'].Antigravity, { command: agyPath, args: ['acp'] });
});

test('resolveAcpPath resolves OS-specific VS Code paths cleanly', () => {
  assert.equal(resolveAcpPath('vscode', '/home/u', 'linux'), '/home/u/.config/Code/User/settings.json');
  assert.equal(resolveAcpPath('vscode', '/Users/u', 'darwin'), '/Users/u/Library/Application Support/Code/User/settings.json');
  assert.equal(resolveAcpPath('zed', '/Users/u', 'darwin'), '/Users/u/.config/zed/settings.json');
  assert.equal(resolveAcpPath('jetbrains', '/Users/u', 'darwin'), '/Users/u/.jetbrains/acp.json');
});

test('CLI dry-run modes succeed cleanly across install, login, and acp', () => {
  const installDry = spawnSync(process.execPath, [CLI_PATH, 'install', 'all-pilot', '--dry-run'], { encoding: 'utf8' });
  assert.equal(installDry.status, 0, installDry.stderr);
  assert.match(installDry.stdout, /https:\/\/opencode\.ai\/v2\/install/);
  assert.match(installDry.stdout, /https:\/\/fx\.sh\/setup\.sh/);

  const acpDry = spawnSync(process.execPath, [CLI_PATH, 'acp', 'zed', '--dry-run'], { encoding: 'utf8' });
  assert.equal(acpDry.status, 0, acpDry.stderr);
  assert.match(acpDry.stdout, /"Antigravity"/);

  const loginDry = spawnSync(process.execPath, [CLI_PATH, 'login', 'agy', '--dry-run'], { encoding: 'utf8' });
  assert.equal(loginDry.status, 0, loginDry.stderr);
  assert.match(loginDry.stdout, /agy login/);
});

test('pickBestBinary chooses newest version and flags PATH shadowing by older Homebrew binary', () => {
  const result = pickBestBinary([
    { path: '/opt/homebrew/bin/opencode', fromPath: true, version: { line: '1.2.27', parsed: parseVersion('1.2.27') } },
    { path: '/Users/demo/.opencode/bin/opencode', fromPath: false, version: { line: '2.5.1', parsed: parseVersion('2.5.1') } },
  ]);
  assert.equal(result.best.path, '/Users/demo/.opencode/bin/opencode');
  assert.equal(result.pathShadowedBy.path, '/opt/homebrew/bin/opencode');
});

test('all 4 SKILL.md files exist with valid YAML frontmatter (no unquoted colon-space)', () => {
  const skills = [
    'antigravity-everywhere',
    'google-ai-ultra-pilot',
    'antigravity-acp-setup',
    'antigravity-headless-bridge',
  ];
  for (const name of skills) {
    const file = path.join(REPO_ROOT, 'skills', name, 'SKILL.md');
    assert.ok(fs.existsSync(file), `missing ${file}`);
    const content = fs.readFileSync(file, 'utf8');
    const fm = content.match(/^---\n([\s\S]*?)\n---/m);
    assert.ok(fm, `missing frontmatter in ${name}`);
    const descLine = fm[1].split('\n').find((l) => l.startsWith('description:'));
    assert.ok(descLine, `missing description in ${name}`);
    const rawVal = descLine.slice('description:'.length).trim();
    if (!rawVal.startsWith('"') && !rawVal.startsWith("'")) {
      assert.ok(!rawVal.includes(': '), `unquoted ": " in ${name} description will fail strict YAML parsers`);
    }
  }
});
