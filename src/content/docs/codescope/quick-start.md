---
title: Quick start
description: Set up codescope for Claude Code, Codex, Cursor or VS Code, and watch it catch a broken rename.
---

You need Node 18 or newer to install it, and a project in git. The program itself is
compiled, and there are builds for macOS, Linux and Windows.

## 1. Install

```bash
npm install -g codescope-mcp
```

## 2. Tell your agent about it

In your project:

```bash
codescope install claude     # or codex, cursor, vscode
```

Then start a new session of your agent.

| Agent | What is written | What you get |
|---|---|---|
| Claude Code | `.mcp.json`, `.claude/settings.json` | The tool, and a hook that speaks up after a breaking edit |
| Codex | `.codex/config.toml` | The tool |
| Cursor | `.cursor/mcp.json` | The tool |
| VS Code | `.vscode/mcp.json` | The tool |

Your other settings stay as they are. `codescope uninstall claude` takes it out again.

## 3. See it work

Rename something that is used elsewhere, by hand, and do not fix the callers:

```console
$ codescope check
Compared with the last commit: 1 source file changed.

BROKEN: 3 places
  Cart.total (src/cart.ts:10): renamed to `grandTotal`, src/cart.ts:10
    src/checkout.ts:4: const due = cart.total()
    src/receipt.ts:5: return [...rows, `Total: ${cart.total()}`].join('\n')
    src/refund.ts:3: export const refund = (cart: Cart) => -cart.total()
```

With Claude Code you do not have to run this. Ask it to rename the method, and the
hook hands it those three lines as soon as the edit is made.

## 4. Ask it things

```bash
codescope uses Cart.add        # who depends on this, with each line
codescope find "add an item"   # where is that, when you do not know its name
codescope show checkout        # its source, what it uses, who uses it
codescope tests Cart.add       # the tests that run it, and how to run them
codescope explore "how is the total worked out"   # how something works
codescope map                  # a first look at a project you do not know
```

## Without installing

```bash
npx -y codescope-mcp check
```

`npx` works for the agent setup too, but the hook then starts more slowly.

## Any other MCP client

Start `codescope serve` in the project's folder. It speaks MCP over standard input
and output:

```json
{
  "mcpServers": {
    "codescope": { "command": "codescope", "args": ["serve"] }
  }
}
```
