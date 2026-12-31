---
title: Commands
description: check, uses, show and tests, with real output, plus every option.
---

Run these anywhere inside a git repository. codescope finds the top of the
repository by itself.

## check

What did the edits break, what do they affect, and which tests should run?

```console
$ codescope check
Compared with the last commit: 1 source file changed.

BROKEN: 3 places
  Cart.total (src/cart.ts:10): renamed to `grandTotal`, src/cart.ts:10
    src/checkout.ts:4: const due = cart.total()
    src/receipt.ts:5: return [...rows, `Total: ${cart.total()}`].join('\n')
    src/refund.ts:3: export const refund = (cart: Cart) => -cart.total()

CHANGED
  src/cart.ts:10 Cart.total (method): renamed to `grandTotal`, 3 uses in 3 files before
  src/cart.ts:3 Cart (class): body, 4 uses in 4 files

TESTS TO RUN: 1 file, likeliest first
  test/checkout.test.ts  (through Cart, 1 step): 1 test
  npx vitest run test/checkout.test.ts
```

It compares your files, saved or staged, with the last commit. If nothing is
uncommitted, it compares your branch with the point where it left the main one. Choose
something else with `--base`:

```bash
codescope check --base main
```

It reports:

- things that were renamed, moved or removed and are still used by their old name
- imports that lead nowhere, and names that are not declared
- members that do not exist on the type they are asked of
- calls that pass too many or too few arguments, and in Java and C# the wrong types
- in Go, Java and C#, a missing `return`; in Go also more or fewer values than there is room for
- required members that are missing, from an object, a struct or a class
- names declared twice, and in Go, imports and variables nobody uses
- in TypeScript, what is private, protected or abstract and used where that does not go
- in C and C++, a declaration that no longer agrees with its definition
- syntax errors

Where the code cannot be followed for certain, it says "possible" and shows
the line, or stays silent.

## uses

Everything that uses a function, method, class, type, field or constant.

```console
$ codescope uses Line.price
src/cart.ts:1 Line.price (property): 2 uses in 2 files
  src/cart.ts
    11: return this.lines.reduce((sum, l) => sum + l.price * l.count, 0)  in Cart.grandTotal
  test/checkout.test.ts
    7: cart.add({ sku: 'tea', price: 5, count: 2 })
```

This follows meaning, not text. Another `price` on another type is not in the list.

## find

For when you do not know the name.

```console
$ codescope find "how are templates compiled to python code"
Likeliest places, by the words in names, comments and code:
  src/jinja2/environment.py:711 Environment.compile (method): 6 uses, 3 of 3 words
  src/jinja2/environment.py:817 Environment.compile_templates (method): 6 uses, 2 of 3 words
  src/jinja2/compiler.py:101 generate (function): 1 use, 3 of 3 words
```

It goes by words, weighed by how rare they are in your project. There is no language model
and no index behind it, so `money back` does not find `refund` unless a comment says so.

## show

The source of a definition with what it uses and who uses it.

```console
$ codescope show checkout
src/checkout.ts:3 checkout (function): 1 use in 1 file
3	export function checkout(cart: Cart, member: boolean) {
4	  const due = cart.total()
5	  return member ? due * 0.9 : due
6	}
Uses 1 definition:
  src/cart.ts:3: export class Cart {
Used by:
  test/checkout.test.ts
    8: expect(checkout(cart, true)).toBe(9)
```

Give it a file and it prints the outline. Give it several names, separated by commas,
and it shows them all.

## tests

The test files that run a definition, likeliest first, and the command to run them.

```console
$ codescope tests Cart.add
src/cart.ts:6 Cart.add (method): 1 test file
  test/checkout.test.ts  (through Cart.add, 1 step): 1 test
  npx vitest run test/checkout.test.ts
```

Without a name, it answers for your current edits.

## Naming things

| Write | For |
|---|---|
| `checkout` | anything called that |
| `Cart.add` | a member of something |
| `src/cart.ts:add` | the one in that file |
| `src/cart.ts:6` | whatever is on that line |

If a name fits more than one thing, you get them all, each under its own heading.

## Options

| Option | Does |
|---|---|
| `--base BRANCH` | `check`: compare with this branch or commit |
| `--exit-code` | `check`: end with 1 if something is broken, for CI |
| `--json` | `check`: the same answer for programs |
| `--all` | never shorten a list |
| `--root DIR` | read this folder, not the repository around you |

The other commands are `install` and `uninstall` for [your agent](/codescope/mcp-tools/),
and `serve` and `hook`, which agents start themselves.
