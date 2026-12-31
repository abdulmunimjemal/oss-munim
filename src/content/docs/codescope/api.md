---
title: CI and JSON
description: Fail a pull request on what it breaks, and read the answers from a program.
---

## In CI

`--exit-code` makes `check` end with 1 when something is broken:

```yaml
# .github/workflows/codescope.yml
name: codescope
on: pull_request
permissions:
  contents: read
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - run: npx -y codescope-mcp check --base origin/${{ github.base_ref }} --exit-code
```

It does not need your dependencies, but it reads them if they are there: with
`node_modules` in place it can also see what your packages export.

In a language with a compiler this will not replace your build. It is there for the
seconds before the build, for Python and JavaScript, and for the list of tests.

## As JSON

```bash
codescope check --json
```

```json
{
  "base": "the last commit",
  "problems": [
    {
      "file": "src/checkout.ts",
      "line": 4,
      "problem": "broken",
      "about": { "name": "Cart.total", "kind": "method", "file": "src/cart.ts", "line": 10 }
    }
  ],
  "changed": [
    {
      "name": "Cart.total",
      "kind": "method",
      "file": "src/cart.ts",
      "line": 10,
      "change": "removed",
      "now": { "name": "Cart.grandTotal", "kind": "method", "file": "src/cart.ts", "line": 10 }
    }
  ],
  "unsure": [],
  "tests": [
    { "file": "test/checkout.test.ts", "distance": 1, "names": ["members pay less"], "far": false }
  ],
  "loading_tests": [],
  "syntax_errors": [],
  "not_analysed": []
}
```

(Shortened: there are three problems.)

| `problem` | Means |
|---|---|
| `broken` | uses something that was renamed, moved or removed |
| `follows` | is wrong only because of another line in the list |
| `import` | an import that leads nowhere |
| `undeclared` | a name that is not declared |
| `member` | a member the type does not have |
| `arguments` | a call that does not fit |
| `lacks` | a required member is missing |
| `twice` | declared twice |
| `unused` | Go: an import or variable nobody uses |
| `overrides nothing` | marked as an override of something that is not there |
| `number of values` | Go, Java and C#: a missing return, or more or fewer values than there is room for |
| `exported in part` | declarations that go together, not all exported |
| `not allowed here` | TypeScript: something private, protected or abstract, used where that does not go |
| `used too early` | TypeScript, JavaScript: a `const`, `let` or class used before it has a value |
| `declared another way` | C, C++: a declaration that says something else than the definition |
| `not defined` | C, C++: declared and used, and defined no more |
| `composer will not find it` | PHP: a class whose file has another name than Composer looks for |

`unsure` holds lines that may be affected but could not be proven. `not_analysed` holds
changed files in languages codescope does not read. `addresses` holds lines that ask for a
web address nothing answers any more. A test with `far` is reached only through code that most things use.
