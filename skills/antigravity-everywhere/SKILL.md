---
name: antigravity-everywhere
description: One-command setup router for installing, signing in, configuring, and verifying Google Antigravity (`agy`, ACP editors, headless subagent) and the official Google AI Ultra 30-day pilot across OpenCode, OpenClaw, Pi, omp, fx, Amp, and Hermes Agent. Use whenever the user asks to install, connect, log in, or test Antigravity or Google AI Ultra in any third-party coding agent or IDE.
---

# Antigravity Everywhere · Master Setup Router

Automate compliant setup of **Google Antigravity** and **Google AI Ultra** across all officially supported coding agents and editors—without ever touching TOS-violating OAuth token bridges.

## First: Choose the Right Official Track

Google separates third-party access into **two distinct, compliant tracks** that do **not** share credentials or quotas:

| User Goal / Target Tool | Track | Credentials & Quota | Skill / Action |
| :--- | :--- | :--- | :--- |
| **OpenCode, OpenClaw, Pi, omp, fx, Amp, Hermes Agent** | **Track A · Google AI Ultra 30-day Pilot** (`2026-12-09` – `2027-01-09`) | Independent **Google AI Ultra plan** OAuth via Google AI Studio; separate monthly allowance, zero impact on Antigravity limits | Load `google-ai-ultra-pilot` |
| **Zed, JetBrains IDEs, VS Code, Xcode, Android Studio, T3 Code** | **Track B · Antigravity ACP (`agy acp`)** | Native **Google Antigravity** login & weekly/5h limits | Load `antigravity-acp-setup` |
| **Claude Code, Codex, CI scripts, or unlisted Agent harnesses** | **Track C · Antigravity CLI Headless (`agy -p`)** or Gemini API Key | Native **Antigravity** headless subagent (`agy -p`) or API Key (with monthly Ultra API credits) | Load `antigravity-headless-bridge` |

> **Hard Safety Boundary (TOS Compliance):**
> Never extract, copy, proxy, or reuse Google Antigravity OAuth tokens inside third-party apps (even inside the 7 eligible pilot apps). On browser OAuth consent screens for Track A apps, confirm the screen shows the **third-party app name and logo** (e.g., `OpenCode`, `OpenClaw`, `Pi`), never `Antigravity`.

## Standard One-Command Workflow

Resolve `{script}` to `scripts/agy-everywhere.mjs` inside this skill directory (or repo root `scripts/agy-everywhere.mjs`).

### Step 1: Run Environment Doctor
Always inspect what is already installed, check for outdated versions, and scan for risky legacy Antigravity OAuth plugins first:

```bash
node "{script}" doctor
```

If `doctor` reports any legacy Antigravity OAuth plugin (e.g., `opencode-antigravity-auth`), warn the user and remove it before proceeding.

### Step 2: Install or Upgrade Target(s)
Preview first with `--dry-run` if the user wants confirmation, then install from verified official URLs:

```bash
# Single target: agy | opencode | openclaw | pi | omp | fx | amp | hermes
node "{script}" install opencode --dry-run
node "{script}" install opencode

# Or install all 7 Google AI Ultra pilot agents
node "{script}" install all-pilot --dry-run
```

### Step 3: Trigger Official Sign-In
Launch the official browser OAuth flow for the target tool. **Never click OAuth consent on the user's behalf without explicit authorization**—let the user verify the account (`@gmail.com` with personal Google AI Ultra for Track A) and approve consent in their browser:

```bash
node "{script}" login opencode
# Or for Antigravity CLI:
node "{script}" login agy
```

### Step 4: Configure ACP Editors (Optional, Track B)
Preview and apply ACP registration with automatic `.bak.<timestamp>` backups and resolved absolute `agy` paths:

```bash
node "{script}" acp zed --dry-run
node "{script}" acp zed --apply
node "{script}" acp jetbrains --apply
node "{script}" acp vscode --apply
# GUI-only editors print step-by-step instructions:
node "{script}" acp xcode
node "{script}" acp t3-code
```

### Step 5: Verify End-to-End
Run verification after sign-in to prove the integration works with live runtime evidence:

```bash
node "{script}" verify agy
node "{script}" verify opencode
node "{script}" verify openclaw
```

## Official References
- Google AI Ultra Third-Party Coding Agents Pilot: https://aistudio.google.com/docs/google-ai-plan-in-other-apps
- Google Blog Announcement: https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/
- Antigravity ACP Editors Guide: https://antigravity.google/docs/ide/extensions/acp/
- Antigravity Third-Party Integration FAQ: https://antigravity.google/docs/faq/
