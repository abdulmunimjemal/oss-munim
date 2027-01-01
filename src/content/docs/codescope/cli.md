---
title: Commands
description: Every question you can ask codescope, with real output, and every option.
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
- code that still asks for a [web address](#routes) that is gone, also from another language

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

The tests that used to change with this code come first.

## callers and calls

Who calls it, who calls those, and so on. `calls` goes the other way.

```console
$ codescope callers Notify
api/message.go:33 Notifier.Notify (method)
  api/message.go:394 MessageAPI.createMessage  (line 408)
    api/mcp.go:76 MCPAPI.sendMessage  (line 86)
      api/mcp.go:60 MCPAPI.serverForRequest  (line 71)
        api/mcp.go:38 NewMCP  (line 40)
        + 1 test file
      + 1 test file
    api/message.go:363 MessageAPI.CreateMessage  (line 386)
      router/router.go:28 Create  (line 211)
        app.go:84 serve  (line 111)
        + 2 test files
      + 1 test file
```

`codescope family NAME` shows what is above and below a type, or the same method on them.

## path

How does the one lead to the other?

```console
$ codescope path CreateMessage Notify
`CreateMessage` leads to `Notify` in 2 steps:
  api/message.go:363 MessageAPI.CreateMessage (method)
    api/message.go:386: created, err := a.createMessage(app, &message)
  api/message.go:394 MessageAPI.createMessage (method)
    api/message.go:408: a.Notifier.Notify(app.UserID, toExternalMessage(msgInternal))
  api/message.go:33 Notifier.Notify (method)
```

## explore

How does something work? You ask in words and get the likeliest code, with how the pieces lead to each other.
It is `find`, `show` and `path` in one answer, so an agent need not open the files one by one.

```console
$ codescope explore "how does a message reach the websocket clients"
HOW THEY LEAD TO EACH OTHER
  API.Handle -> client.startReading -> printWebSocketError

api/stream/stream.go:146 API.Handle (method): 2 uses in 2 files
146	func (a *API) Handle(ctx *gin.Context) {
147		conn, err := a.upgrader.Upgrade(ctx.Writer, ctx.Request, nil)
...
```

## routes

Web addresses: which function answers, and what asks for it.

```console
$ codescope routes /application
9 routes that fit
  DELETE /application/:id  -> api/application.go:195 ApplicationAPI.DeleteApplication
    said at router/router.go:259: clientElevated.DELETE("/application/:id", applicationHandler.DeleteApplication)
    asked for at ui/src/tests/message-actions.test.ts:100: const resp = await fetch(`${gotify.url}/application/${app.id}`, {
  POST /application/:id/image  -> api/application.go:417 ApplicationAPI.UploadApplicationImage
    said at router/router.go:225: app.POST("/:id/image", applicationHandler.UploadApplicationImage)
    asked for at ui/src/application/AppStore.ts:32: await axios.post(`${config.get('url')}application/${id}/image`, formData, {
...
```

The address is put together from what the router is mounted under, constants and class annotations. Prefixes, groups and
versions are followed through files. It knows Express, Fastify, Hono, Koa, NestJS, Next.js, SvelteKit, FastAPI, Flask,
Flask-RESTful, Flask-AppBuilder, Django, Django REST framework and django-ninja, Rails, Spring (Java and Kotlin), WebFlux, JAX-RS, Micronaut, Ktor,
ASP.NET, Gin, Echo, Chi, Gorilla, Beego, `net/http`, gRPC gateways, Laravel, Symfony, WordPress, Nextcloud, Nuxt, Astro, Medusa, axum, Actix,
poem and others.

How much it finds depends on the framework and on what a project builds on top of it: in 65 projects it had not seen, 49% of
the addresses at first sight, all of them in some and none in others. [The numbers](/codescope/benchmarks/#6-web-addresses).

## rename

```console
$ codescope rename Notify Publish
api/message.go:33 Notifier.Notify (method), with 5 definitions that have to be named alike: `Notify` to `Publish`, 28 edits in 7 files
  api/message.go
    33: Publish(userID uint, message *model.MessageExternal)
    408: a.Notifier.Publish(app.UserID, toExternalMessage(msgInternal))
...
```

Without `--write` it only shows what it would do. Before anything is written, the whole project is linked again with the new
name in place. If that leaves something broken, or the name means something else already, it refuses and says why. Places where the name
may be meant but cannot be proven are listed, for you to look at.

## history

Who changed it and why, and which files change along with it. For a function it follows its lines, for a file its commits.

```console
$ codescope history context.go
context.go
  300 commits or more by 151 people, 75 of them repairs. The last was today.
    151065a today: fix(context): prevent nil pointer panic in PostForm getters when Request is nil (#4798)
    ff07c56 5 days ago: fix(context): apply SetSameSite to cookies without SameSite in SetCookieData (#5032)
...
  Of 297 commits with few files, these changed with it:
    135 times: context_test.go
  84 other files did so less often (--all).
```

## map and unused

`codescope map` is the first look at a project: languages, folders and what they use, where it starts, what most of it stands on,
import cycles, and the files that changed most lately. `codescope unused [FOLDER]` lists what nothing uses, and what only tests use.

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
| `--write` | `rename`: do it |
| `--all` | never shorten a list |
| `--root DIR` | read this folder, not the repository around you |

The other commands are `install` and `uninstall` for [your agent](/codescope/mcp-tools/),
and `serve` and `hook`, which agents start themselves.
