![Snapout](assets/snapout.svg)

# Snapout

**When your coding agent says “one more fix” for the fifth time.**

Type `/snapout` in Claude Code or Antigravity, or `$snapout` in Codex. Before another retry, the agent has to answer one question.

> What changed since the last try, and what result should change because of it?

If there's no good answer, it looks for a check that can settle the issue. If a write timed out, it checks whether the change already landed.

[Download Snapout](https://github.com/osho-m/snapout/releases/latest/download/snapout.zip) · [Read the entire skill](skills/snapout/SKILL.md) · [Try the demo](#try-the-demo)

![Demo: 1. The unmodified demo fails one check; 2. Fix on a scratch copy of the demo; 3. Recheck on the copy passes. Sources: One-line change made on a copy; the repo demo stays broken on purpose; Real output.](demo-workflow.gif)

## Install

Run this in your project with the [skills CLI](https://github.com/vercel-labs/skills).

```sh
npx skills add osho-m/snapout --skill snapout
```

To target all three tools in one project, use the following command. Drop any `-a` pair you don't need.

```sh
npx skills add osho-m/snapout --skill snapout -a codex -a claude-code -a antigravity --copy
```

**Manual install** works without Node.js. [Download the ZIP](https://github.com/osho-m/snapout/releases/latest/download/snapout.zip), unzip it, and copy the `snapout` folder into the directory for your tool. Create parent directories if needed.

| Tool | This project | All projects | Invoke |
| --- | --- | --- | --- |
| [Codex](https://learn.chatgpt.com/docs/build-skills) | `.agents/skills/` | `~/.agents/skills/` | `$snapout` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/` | `~/.claude/skills/` | `/snapout` |
| [Antigravity](https://antigravity.google/docs/skills/) | `.agents/skills/` | `~/.gemini/config/skills/` | `/snapout` |

Codex and Antigravity can share one project copy. On Windows, `~` means your user folder. If your tool doesn't pick up the skill, start a new session and check that the path ends in `skills/snapout/SKILL.md`.

Other tools that support [Agent Skills](https://agentskills.io/specification) can use the same folder. If your chat doesn't load skills, paste the text below the YAML header into the conversation.

## Use it

| Claude Code or Antigravity | Codex | What it does |
| --- | --- | --- |
| `/snapout` | `$snapout` | Break the current loop and verify the original failure. |
| `/snapout guard` | `$snapout guard` | Watch for the second equivalent failure or two fixes undoing each other in this conversation. |
| `/snapout off` | `$snapout off` | Turn off guard mode. |
| `/snapout handoff` | `$snapout handoff` | Summarize the blockage for a fresh session without taking more actions. |

You can add a constraint in the same message, such as `/snapout diagnose only. Don't edit files.`

Guard mode stays active in the current conversation until you say `/snapout off` or `$snapout off`. If you start a new conversation, enable guard mode again. To check a specific blockage without leaving guard mode on, use `/snapout` or `$snapout` on its own.

### Switching tools mid-task

Ask for a handoff, review it for sensitive details, and paste it into the next chat.

> **Goal** — Load widget v2 in CI.<br>
> **Stuck at** — CI imports v1. Local imports v2.<br>
> **Tried** — Cleared the cache and rebuilt. No change. A stale lockfile is still a guess.<br>
> **Next** — Check the lockfile CI uses. If it pins v1, inspect the dependency update. If it pins v2, trace the module path in CI.

## Try the demo

The [demo](demo/) contains a deliberately broken receipt. A free order displays `Shipping: Pending` even though the formatter passes its checks.

In a [fresh copy of this repository](https://github.com/osho-m/snapout/archive/refs/heads/main.zip) with Snapout installed and Node.js available, run `node demo/check.mjs`. Expect **one failure**. Then give your agent this prompt.

```text
/snapout We changed formatShipping twice. Free shipping still shows Pending
on receipts. Keep missing prices pending. Fix only demo/receipt.mjs and run
node demo/check.mjs.
```

In Codex, replace `/snapout` with `$snapout`. A successful fix passes all eight checks without changing `demo/check.mjs`.

<details>
<summary>See what went wrong</summary>

The formatter gets `null` before it ever sees the zero. In `receipt()`, the fallback operator treats every falsy value as missing.

```diff
-  const shipping = order.shippingCents || null;
+  const shipping = order.shippingCents ?? null;
```

The new fallback preserves zero. The receipt now says `Free` for zero, `$4.25` for 425 cents, and `Pending` for null or missing values.

</details>

## Limits and privacy

Snapout is one Markdown file. It installs no hooks, runs no background process, and has no telemetry of its own. Your agent still uses its usual tools, permissions, and data settings. Guard mode relies on the model following instructions while they're in context. It can't stop a frozen process or enforce a spending limit.

[Behavior checks](tests/scenarios.md) · [MIT license](LICENSE)
