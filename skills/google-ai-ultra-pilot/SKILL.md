---
name: google-ai-ultra-pilot
description: "Install, upgrade, authenticate, and troubleshoot the official Google AI Ultra 30-day third-party coding agent pilot (2026-12-09 to 2027-01-09) across all 7 eligible apps: OpenCode, OpenClaw, Pi, omp, fx, Amp, and Hermes Agent."
---

# Google AI Ultra · 7 Eligible Third-Party Coding Agents

Connect a personal **Google AI Ultra** plan (`@gmail.com`) to run **Gemini 4** models directly inside Google's 7 officially supported third-party coding agents during the fixed 30-day pilot (**December 9, 2026 – January 9, 2027**).

## Pre-Flight Eligibility Checklist

Verify all four items before starting login:
1. **Plan & Account**: Personal `@gmail.com` account holding an active **Google AI Ultra** plan (individual subscriber or paying family plan manager).
   - **Not eligible**: Google AI Pro / Plus / Free, shared Google Family members (even if they also hold their own Ultra plan), Google Workspace, Education, or Ultra for Business.
2. **Age & Region**: Verified 18+ Google Account in a region supporting both Google AI Ultra and Gemini API (disable VPNs routed through unsupported regions).
3. **Quota Isolation**: Usage draws from a **separate monthly bonus allowance** shared across the 7 eligible apps and all pilot models. Hitting this limit has **zero impact** on Google Antigravity, Google AI Studio, or Gemini App quotas.
4. **Data Governance**: Pilot requests fall under **Gemini API Unpaid Services Terms** (prompts, code context, tool calls, and outputs may be logged to improve Google products/models). For confidential or enterprise code, connect a **paid Gemini API key** backed by Google Cloud Billing instead.

## Supported Pilot Models

All four models share one monthly third-party pilot allowance:
- `gemini-4-neon` — Deep reasoning with fast end-to-end completion
- `gemini-4-carbon` — Hardest long-horizon debugging & research (consumes quota fastest)
- `gemini-4-hydrogen` — Fast, efficient everyday agentic coding (recommended default to stretch quota)
- `gemini-3.5-flash-lite` / `gemini-flash-lite-latest` — Low-latency background tasks & fast searches

> **Not supported on plan auth (returns `400` / `403` / zero-quota `429`)**: Google Search grounding (`google_search` on certain clients), server-side Deep Research, File Search, image/video generation, and TTS. Use a Gemini API key for those features.

## All 7 Eligible Agents · Verified Install & Sign-In Matrix

### 1. OpenCode (`opencode.ai`)
- **Critical Version Note**: Must be **OpenCode v2 (`v2.5.1+`)**. Do **not** use `opencode.ai/install` (which only installs OpenCode v1 `1.19.x`) or legacy npm `opencode-ai`. Use the official **v2 installer**:
  ```bash
  curl -fsSL https://opencode.ai/v2/install -o /tmp/opencode-v2-install.sh && bash /tmp/opencode-v2-install.sh
  # Or if upgrading an existing OpenCode v1 install:
  opencode upgrade --major
  ```
- **Watch for PATH shadowing**: If you previously installed OpenCode via Homebrew (`/opt/homebrew/bin/opencode`), either `brew uninstall opencode` or put `~/.opencode/bin` ahead of `/opt/homebrew/bin` in `PATH`.
- **Remove legacy unofficial plugins**: Check `~/.config/opencode/opencode.json` and delete any old Antigravity OAuth token plugins.
- **Sign in**:
  ```bash
  opencode auth login
  # Choose: Google -> Google AI Ultra plan (or run /connect inside OpenCode TUI)
  ```
- **Verify**: `opencode auth list` shows Google connected; run a quick prompt with `gemini-4-hydrogen` or `gemini-4-neon`.

### 2. OpenClaw (`openclaw.ai`)
- **Minimum Version**: `v2026.12.7+`
  ```bash
  curl -fsSL https://openclaw.ai/install.sh -o /tmp/openclaw-install.sh && bash /tmp/openclaw-install.sh
  # or: npm install -g openclaw@latest
  ```
- **Sign in**:
  ```bash
  openclaw models auth login --provider google --set-default
  ```
  - Prints `Google AI Ultra plan connected (<email>)` and defaults to `google/gemini-4-hydrogen`.
- **Verify**: `openclaw models list --provider google`

### 3. Pi (`pi.dev`, Earendil)
- **Prerequisite**: Requires **Node.js >= 22.19.0**.
- **Install / Update**:
  ```bash
  # Interactive official installer (prompts y to install and Y/n to launch):
  curl -fsSL https://pi.dev/install.sh -o /tmp/pi-install.sh && sh /tmp/pi-install.sh
  # Non-interactive / scripted install (recommended for automation):
  npm install -g --ignore-scripts @earendil-works/pi-coding-agent
  # Windows PowerShell: irm https://pi.dev/install.ps1 | iex
  ```
- **Sign in (direct CLI command)**:
  ```bash
  pi auth login google-ai-ultra
  # Or launch `pi` and run `/login` -> Google AI Ultra plan
  ```
- **Verify**: `pi auth check --provider google-ai-ultra --json`

### 4. omp / Oh-My-Pi (`stencil.so`, Stencil Labs)
- **Minimum Version**: `v19.4.10+` (`v19.4.11+` also supports importing Antigravity CLI sessions via `omp --from-agy` or `/resume @agy`)
  ```bash
  curl -fsSL https://omp.sh/install -o /tmp/omp-install.sh && sh /tmp/omp-install.sh
  ```
- **Sign in**: Launch `omp`, run `/login` (**Google AI Ultra** is listed first), approve browser consent.

### 5. fx (`fx.sh`, Vercel Labs)
- **Install / Update** (~7.6 MiB native Zig binary):
  ```bash
  curl -fsSL https://fx.sh/setup.sh -o /tmp/fx-setup.sh && bash /tmp/fx-setup.sh
  ```
- **Sign in (direct CLI command)**:
  ```bash
  fx login google
  # Opens browser OAuth for "Sign in with Google (AI Ultra)"
  ```
  *(Or run `/provider` inside interactive `fx`)*
- **Quick one-shot test**:
  ```bash
  fx --provider google --model gemini-4-hydrogen ask "Reply with exactly one word: OK"
  ```

### 6. Amp (`ampcode.com`, Amp Frontier)
- **Install / Update**:
  ```bash
  curl -fsSL https://ampcode.com/install.sh -o /tmp/amp-install.sh && bash /tmp/amp-install.sh
  # or npm: npm install -g @ampcode/cli
  ```
- **Sign in**: Run `amp login` / launch `amp` -> open Model Provider Settings -> select **Google AI Ultra plan** -> approve browser consent.

### 7. Hermes Agent (`hermesagent.com`, Nous Research)
- **Install / Update**:
  ```bash
  curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh -o /tmp/hermes-install.sh && bash /tmp/hermes-install.sh
  ```
- **Sign in**:
  ```bash
  hermes model
  # Select: Google (Google AI Ultra plan or Gemini API key) -> Sign in with Google (AI Ultra)
  hermes chat
  ```

## Remote SSH / Devbox / Container Sign-In

Google cryptographically binds each DPoP OAuth session to the enrolling machine. **Never `scp` or copy credentials from your laptop to a remote server.** Instead:
1. Start sign-in directly on the remote host; note the loopback callback port `127.0.0.1:<port>` and printed URL.
2. Either forward that port from your laptop: `ssh -N -L <port>:127.0.0.1:<port> user@remote-host`, **or** open the URL locally and paste the final `http://127.0.0.1:...` callback URL back into the remote terminal.

## Maintenance & Troubleshooting

- **7-day renewal**: Grants expire every 7 days with no silent renewal (`invalid_grant` / `invalid_dpop_proof`). Simply re-run the sign-in flow and ensure system NTP clock sync is enabled.
- **Disconnect everywhere**: Revoke via app settings or https://myaccount.google.com/connections.
- **Quota exhausted (`429`)**: Switching models does not reset the shared monthly allowance. Wait for monthly reset, switch to Google Antigravity (unaffected), or connect a Gemini API key (and claim the monthly API credits included with personal Google AI Ultra).
