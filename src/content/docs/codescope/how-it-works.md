---
title: How it works
description: The project is linked twice, as it was and as it is, and the two are compared. No index, no guessing.
---

A compiler answers "is this code right?". codescope answers a narrower question, "what
did this edit do?", and that can be answered quickly without building anything.

## Two versions, compared

1. **Read.** Every source file is parsed, on all cores. For each file codescope keeps the
   definitions, the references and the scopes, and drops the rest.
2. **Link.** Each reference is followed to the definition it means: through scopes,
   imports, re-exports, inheritance and inferred types.
3. **Do it again for the last commit.** Only the files git says are different are read a
   second time.
4. **Compare.** A reference that led to something before and leads nowhere now is broken.
   So is a call that no longer fits. If code much like the removed code turned up under
   another name, that is where it went.
5. **Walk outwards** from what changed, through callers, to the tests.

## Proven and possible

For each reference there are three outcomes:

- **Proven.** Scopes, imports and types lead to one definition. Only these are called broken.
- **Possible.** The name fits, but the type of what it is asked of cannot be told. These
  are listed apart, as possible.
- **Not ours.** It leads into the standard library or an installed package.

The same links answer the other questions: `callers`, `path`, `explore`, `unused` and `rename` walk them, and `history` asks git.

A tool that is wrong a third of the time gets ignored, by people and by agents. So where
there is doubt, codescope says less.

## No index

Earlier versions kept a database and a watcher to keep it fresh. An index is one more
thing that can be out of date, and agents change files, switch branches and open
worktrees faster than anything can follow. codescope keeps nothing now. Reading all of Django takes
0.2 seconds, so there is little to save.

As an MCP server it does remember the files it has read, by their size and time, for as
long as the server runs.

## What it is made of

It is written in Rust. TypeScript and JavaScript are parsed by [oxc](https://oxc.rs), Python by
the parser of [ruff](https://github.com/astral-sh/ruff), Java and C# by
[tree-sitter](https://tree-sitter.github.io), and Go, Rust, PHP, C and C++ by parsers written for
this. The names in the standard libraries come from TypeScript's own declarations,
[typeshed](https://github.com/python/typeshed), Rust's sources and PHP's stubs. Everything after parsing, which is where the
answers come from, is codescope's own.

It is one program, about 26 MB, with no runtime to install next to it.

## What it is not

- **Not a type checker.** It reports names, members, imports, calls and required members
  that no longer fit. It will not tell you that a `string` went where a `number` belongs
  in TypeScript, Python or Go. Keep `tsc`, pyright and `go build`.
- **Not a linter.** It has no opinion on style.
- **Not a judge of behaviour.** If the code fits together and does the wrong thing, only a
  test will notice. That is why `check` ends with the tests to run.
