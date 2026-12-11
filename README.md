# Antigravity Everywhere · Multi-Agent Setup Skill Collection

One-command Agent Skills collection and zero-dependency setup CLI (`agy-everywhere.mjs`) to install, authenticate, configure, and verify **Google Antigravity** and the official **Google AI Ultra 30-day third-party coding agent pilot** across every officially supported agent and IDE.

![Google AI Ultra & Antigravity 7-Agent + ACP Cheat Sheet](./assets/cheat-sheet.png)

## Two Official Compliant Tracks (No TOS-Violating OAuth Bridges)

Google separates third-party coding agent access into distinct, officially supported tracks that do **not** share credentials or quotas:

| Track | Supported Tools | Credentials & Quota |
| :--- | :--- | :--- |
| **Track A · Google AI Ultra 30-day Pilot** (`2026-12-09` – `2027-01-09`) | **OpenCode**, **OpenClaw**, **Pi**, **omp**, **fx**, **Amp**, **Hermes Agent** | Independent **Google AI Ultra plan** OAuth via Google AI Studio; separate monthly bonus allowance with **zero impact** on Antigravity limits |
| **Track B · Antigravity ACP (`agy acp`)** | **Zed**, **JetBrains IDEs**, **VS Code**, **Xcode**, **Android Studio**, **T3 Code** | Native **Google Antigravity** login & weekly/5h limits |
| **Track C · Antigravity Headless (`agy -p`)** | **Claude Code**, **Codex**, custom orchestrators, shell scripts, CI | Native **Antigravity** CLI subagent calls (`agy -p`) or Gemini API Key |

> **Important TOS Notice:** Never extract or reuse Google Antigravity OAuth tokens inside third-party apps. When authenticating Track A apps, confirm the Google consent screen displays the **third-party app name and logo** (never Antigravity).

---

## Included Skills (`skills/`)

1. **`antigravity-everywhere`** — Master setup router with bundled zero-dependency CLI (`scripts/agy-everywhere.mjs`). Audits your environment, flags risky legacy OAuth plugins, installs/upgrades official binaries, guides browser OAuth sign-in, writes ACP configs with automatic backups, and runs end-to-end verification.
2. **`google-ai-ultra-pilot`** — Complete verified install, login, remote SSH port-forwarding, model routing (`gemini-4-neon`, `gemini-4-carbon`, `gemini-4-hydrogen`, `gemini-3.5-flash-lite`), and 7-day renewal playbook for all 7 official pilot agents.
3. **`antigravity-acp-setup`** — Native `agy acp` setup across Zed, JetBrains IDEs, VS Code, Xcode, Android Studio, and T3 Code.
4. **`antigravity-headless-bridge`** — Compliant `agy -p` / `stream-json` delegation patterns for Claude Code, Codex, and custom agent harnesses.

---

## Quick Start

### Install as Agent Skills (Works in Antigravity, Claude Code, Codex, OpenCode, OpenClaw, Pi, Cursor)
```bash
npx skills add BENZEMA216/antigravity-everywhere
```

### Or Run the Zero-Dependency Setup CLI Directly
```bash
# 1. Full environment & TOS safety check
node scripts/agy-everywhere.mjs doctor

# 2. Preview & install/upgrade any target (agy | opencode | openclaw | pi | omp | fx | amp | hermes | all-pilot)
node scripts/agy-everywhere.mjs install opencode --dry-run
node scripts/agy-everywhere.mjs install opencode

# 3. Launch official sign-in flow
node scripts/agy-everywhere.mjs login opencode

# 4. Auto-configure Antigravity ACP in editors (with automatic .bak backup)
node scripts/agy-everywhere.mjs acp zed --dry-run
node scripts/agy-everywhere.mjs acp zed --apply

# 5. End-to-end verification
node scripts/agy-everywhere.mjs verify agy
node scripts/agy-everywhere.mjs verify opencode
```

---

## Official Links

- [Google AI Studio · Use your Google AI Ultra plan in eligible coding agents](https://aistudio.google.com/docs/google-ai-plan-in-other-apps)
- [Google Blog · Announcement](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/)
- [Google Antigravity · ACP Editors Setup](https://antigravity.google/docs/ide/extensions/acp/)
- [Google Antigravity · FAQ & Third-Party Policy](https://antigravity.google/docs/faq/)
