---
title: Coming from 0.5
description: Since 1.0, codescope is a new program under the same name. What changed, and what to do.
---

Version 1.0 was written again from nothing, in Rust, around a different question.
0.5 asked "where is this name?" and kept an index to answer it quickly. 1.0 asks "what
did this edit break?" and works it out from the files each time.

## What to do

```bash
npm install -g codescope-mcp@latest
codescope install claude     # adds the hook that 0.5 did not have
```

Settings that start `codescope mcp .` keep working. You can delete the `.codescope/`
folder and its line in `.gitignore`.

## What is different

| | 0.5 | Now |
|---|---|---|
| Finds things by | name | meaning: imports, scopes, types |
| Languages | 21, by name | ten by their own rules, and 23 by name |
| MCP tools | 11 | 1 |
| Index | `.codescope/graph.db`, kept fresh by a watcher | none |
| Tells you what an edit broke | no | yes |
| JavaScript API | yes | no, use [`--json`](/codescope/api/) |

| Before | Now |
|---|---|
| `codescope impact NAME` | `codescope callers NAME`, or `uses NAME` for every line |
| `codescope get NAME`, `neighborhood NAME` | `codescope show NAME` |
| `codescope callees NAME` | `codescope calls NAME` |
| `codescope context TASK` | `codescope explore WORDS` |
| `codescope affected FILE` | `codescope tests`, for the edits you have made |
| `codescope search TEXT` | `codescope find WORDS` |
| `codescope index`, `watch`, `stats` | not needed |

## If you need the old one

It stays on npm, with its JavaScript API:

```bash
npm install -g codescope-mcp@0.5
```
