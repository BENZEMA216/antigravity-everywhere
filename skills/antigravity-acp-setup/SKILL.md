---
name: antigravity-acp-setup
description: Install Google Antigravity CLI (`agy`), authenticate once, and configure native Agent Client Protocol (`agy acp`) across Zed, JetBrains IDEs, VS Code, Xcode, Android Studio, and T3 Code using your official Antigravity quota.
---

# Antigravity ACP · Multi-Editor Setup

Run the unmodified, official **Google Antigravity** agent inside any editor or desktop client that supports the **Agent Client Protocol (ACP)** via `agy acp`.

> Unlike the 30-day Google AI Ultra third-party pilot, ACP uses your **native Antigravity runtime and quota directly** (works on Free, Plus, Pro, Ultra, and Gemini Enterprise plans) and is permanently permitted under Google Antigravity's Terms of Service.

## Step 1: Install & Sign In to Antigravity CLI (`agy`)

### macOS / Linux / Googlebook
```bash
curl -fsSL https://antigravity.google/cli/install.sh -o /tmp/agy-install.sh && bash /tmp/agy-install.sh
```
### Windows (PowerShell)
```powershell
irm https://antigravity.google/cli/install.ps1 | iex
```

Verify installation and resolve the **absolute binary path** (required by GUI IDEs that do not inherit your shell `PATH`):
```bash
agy --version
which agy    # e.g. /Users/<you>/.local/bin/agy
```

Sign in once so `agy acp` reuses cached credentials:
```bash
agy login
# or: agy acp --login
```

Check quota status:
```bash
agy usage
```

## Step 2: Register `agy acp` in Your Editor or Client

If `antigravity-everywhere` is installed, you can automate JSON config merging (with automatic `.bak.<timestamp>` backups):
```bash
node "<path-to>/agy-everywhere.mjs" acp zed --apply
node "<path-to>/agy-everywhere.mjs" acp jetbrains --apply
node "<path-to>/agy-everywhere.mjs" acp vscode --apply
```

Or configure manually with your absolute path from `which agy`:

### Zed (`~/.config/zed/settings.json`)
```json
{
  "agent_servers": {
    "Antigravity": {
      "type": "custom",
      "command": "/absolute/path/to/agy",
      "args": ["acp"]
    }
  }
}
```
Open **Agent Panel** → **+** → **External Agents** → **Antigravity**.

### JetBrains IDEs (`~/.jetbrains/acp.json`)
Applies to IntelliJ IDEA, PyCharm, WebStorm, GoLand, Rider, CLion, etc. (requires the AI Assistant / AI Chat plugin):
```json
{
  "agent_servers": {
    "Antigravity": {
      "command": "/absolute/path/to/agy",
      "args": ["acp"]
    }
  }
}
```
Reopen **AI Chat** and select **Antigravity** below the prompt box.

### VS Code (`settings.json`)
Install the community **ACP Client** extension (`formulahendry.acp-client`) — or use the official Antigravity VS Code extension — then add to user `settings.json`:
```json
{
  "acp.agents": {
    "Antigravity": {
      "command": "/absolute/path/to/agy",
      "args": ["acp"]
    }
  }
}
```
Run **ACP: Connect to Agent** from Command Palette → **Antigravity**.

### Xcode (macOS)
1. Open **Xcode → Settings → Intelligence**.
2. Under **Agents**, click **Add an Agent**.
3. **Command**: paste the exact absolute path from `which agy` (Xcode does not expand `~` or read shell `PATH`).
4. **Arguments**: `acp` → click **Add**.

### Android Studio
Install Google Antigravity directly from Android Studio's built-in **ACP Registry** (no manual JSON required).

### T3 Code (`t3.codes`)
T3 Code natively drives `agy acp` and does **not** need the 30-day Google AI Ultra pilot:
1. Open **T3 Code → Settings → Providers → Antigravity**.
2. Toggle Enable (installs or attaches to local `agy`), click **Sign in** with your Google Account, and pick your Antigravity models.

## Step 3: Verify ACP Readiness
```bash
agy acp --help
agy usage --json
```
