---
title: With your agent
description: The hook that speaks up after a breaking edit, and the one MCP tool with five questions.
---

`codescope install claude` adds two things: a hook, which works without the
agent thinking of it, and a tool, which the agent can ask.

## The hook

It runs after every edit and every shell command Claude Code makes, when you send a prompt,
and before the agent stops. Where nothing changed it is done after a look at `git status`. If something is left broken, the
agent reads this before it does anything else:

```text
codescope: after this edit, still to fix:
BROKEN: 3 places
  Cart.total (src/cart.ts:10): renamed to `grandTotal`, src/cart.ts:10
    src/checkout.ts:4: const due = cart.total()
    src/receipt.ts:5: return [...rows, `Total: ${cart.total()}`].join('\n')
    src/refund.ts:3: export const refund = (cart: Cart) => -cart.total()
```

It is made to stay out of the way:

- An edit that breaks nothing costs no tokens: the hook prints nothing.
- It says each thing once. While the agent works through the list, it does not repeat it.
- What was already broken when the session began is left out. That is somebody else's work.
- When the agent wants to stop and something it broke is still broken, the hook sends
  it back once with the list. Once only, so it cannot keep the agent from finishing.
- If anything goes wrong inside the hook, it is silent.

## The tool

There is one MCP tool, `codescope`. It only reads.

| `do` | Answers |
|---|---|
| `check` | What did my edits break, what do they affect, which tests should run? |
| `uses` | What uses this? Every line, by meaning and not by text. |
| `find` | Where is that? The likeliest places for a question in words. |
| `show` | The source of something, what it uses and who uses it. Or the outline of a file. |
| `tests` | Which test files run this, likeliest first? |

| Also | |
|---|---|
| `what` | For `find`: the words. For `uses`, `show` and `tests`: `name`, `Owner.name`, `file:name` or `file:line` |
| `base` | For `check`: a branch or commit to compare with |
| `all` | Do not shorten long lists |
| `root` | Another folder, for example a second worktree |

One tool with five questions keeps the description that sits in your agent's context
short. Version 0.5 had eleven tools.

## Is it worth telling the agent to use it?

For Claude Code, no. The hook does that. For the others, one line in `AGENTS.md` helps:

```text
After editing code, call codescope with do=check and fix what it lists.
```
