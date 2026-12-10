---
name: antigravity-headless-bridge
description: Call Google Antigravity CLI (`agy -p`) compliantly as a headless subagent or tool from Claude Code, Codex, custom orchestrators, shell scripts, or CI pipelines without violating Google Antigravity Terms of Service.
---

# Antigravity CLI Headless (`agy -p`) · Compliant Subagent Integration

Need to use **Google Antigravity** from an agent harness that is **not** on the 7-app Google AI Ultra pilot list (such as **Claude Code**, **OpenAI Codex**, custom Python/Node orchestrators, or CI pipelines)?

Google Antigravity's official FAQ explicitly permits running the unmodified Antigravity CLI in **headless mode (`agy -p`)** as a tool or subagent from another harness.

## TOS Compliance Boundary

- **Allowed**: Calling unmodified `agy -p "..."` as a subagent or tool to delegate coding, research, code review, or verification tasks.
- **Prohibited**:
  - Extracting or reusing Antigravity OAuth tokens inside external apps.
  - Wrapping `agy -p` or `agy acp` as a raw OpenAI/Anthropic-compatible model inference proxy to power an external agent loop.
  - Sharing, pooling, or reselling a single individual subscription across multiple users.

## Quick Verification

Ensure `agy` is installed and authenticated:
```bash
agy --version
agy usage
```

Run a minimal end-to-end headless smoke test:
```bash
agy -p "Reply with exactly one word: OK" --disable-slash-commands --output-format text
```

## Production Invocation Patterns

### 1. Structured JSON Output (Best for Subagent Delegation)
```bash
agy -p "Audit src/auth.ts for token leakage risks and return concise findings" \
  --model gemini-4-neon-high \
  --output-format json \
  --print-timeout 180s
```

### 2. Read-Only Plan / Review Mode (Safe Delegation)
```bash
agy -p "Review the current git diff for regressions and edge cases" \
  --mode plan \
  --model gemini-4-carbon-high \
  --output-format text
```

### 3. Streaming NDJSON for Multi-Turn Orchestrators
```bash
printf '{"type":"user","content":"Summarize README.md in 3 bullets"}\n' | \
  agy -p --input-format stream-json --output-format stream-json
```

### 4. Invoking from Claude Code / Codex / Custom Agents
Tell the parent agent to delegate bounded subtasks to `agy -p` with explicit scope and `--mode plan` (for read-only review/research) or `--mode accept-edits` (when delegating scoped implementation inside an isolated branch/worktree).

## When to Use a Gemini API Key Instead

If your external harness requires **raw model inference** (custom system prompt + its own tool loop) and is **not** one of the 7 Google AI Ultra pilot apps, do **not** wrap `agy -p` as a proxy. Instead, configure a standard **Gemini API key** from https://aistudio.google.com/apikey (personal Google AI Ultra subscribers can also claim their included monthly API credits in Google AI Studio).
