---
title: Languages
description: The ten languages codescope follows and the 23 it reads by name, what it knows about each, what judges it, and where it stays silent.
---

codescope follows ten languages by their own rules, and each was compared with the program that has the last word on it.
It reads [23 more by name](#by-name).

| Language | Files | Compared with |
|---|---|---|
| TypeScript, JavaScript | `.ts` `.tsx` `.mts` `.cts` `.js` `.jsx` `.mjs` `.cjs`, and the scripts in `.vue` `.svelte` `.astro` | the TypeScript compiler |
| Python | `.py` | pyright |
| Go | `.go` | Go's type checker |
| Java | `.java` | `javac` |
| C# | `.cs` | Roslyn |
| C, C++ | `.c` `.h` `.cc` `.cpp` `.cxx` `.hh` `.hpp` `.hxx` `.ipp` `.tpp` `.tcc` `.inl` | clang |
| Rust | `.rs` | `cargo check` |
| PHP | `.php` `.phtml` | PHPStan |

Change a file it cannot read and it says so. It does not pretend to have checked it.

## TypeScript and JavaScript

Follows `tsconfig.json` paths, package `exports`, workspaces, re-exports, inferred types,
generics and conditional types. It reads the type declarations of the packages in
`node_modules`. The standard library is built in.

Plain JavaScript is followed as far as values can be: classes, objects, what functions
return, JSDoc types.

## Python

Follows packages with and without `__init__.py`, star imports, inheritance, decorators,
properties, dataclasses and annotations. It reads what is installed in `.venv` or the
active environment. The standard library is built in.

Python that is put together while it runs (`setattr`, `__getattr__`, names built from
strings) cannot be known by reading. There, codescope stays silent.

## Go

Follows modules, workspaces, embedded structs, method sets, generics, and interfaces
satisfied without being named. Code for every build tag and system is read, so an answer
may point at a file your own build leaves out.

## Java

Follows overloads, inheritance, generics, nested and anonymous classes, lambdas, records,
enums, and what Lombok adds.

Java's library is read from class files: the JDK the project is built with, and the
jars that `pom.xml`, the Gradle files or `gradle.lockfile` name, as far as Maven or
Gradle have downloaded them already. Nothing is run and nothing is fetched. When a jar or
its version cannot be told for sure, codescope never claims that something is missing
from it.

| Setting | Does |
|---|---|
| `CODESCOPE_JDK` | Use the JDK in this folder. Empty: use none. |
| `CODESCOPE_JARS` | Use the jars in these folders in place of the ones the build files name. |

`gradle.properties` and `settings.xml` are not opened, because people keep passwords there.

## C\#

Follows projects and references between them, namespaces, global and implicit usings,
partial classes, overloads by the language's own rules, extension methods, generics,
records and nullable types.

What a source generator writes while the project is built is not there to read. Names that may come from one are not
called missing, so codescope notices less in projects that lean on them.

## C and C++

Follows `#include` as the build files say (`compile_commands.json`, CMake, Make, Meson and
others, all read as text), macros, `#if`, structs, typedefs, classes, overloads, templates
and namespaces. C's library is built in, and so are the names of the C++ library.

All branches of `#if` are read. What is only there on another system is not called missing.
When a header cannot be found, the names it might bring are not called missing either. What
a heavy macro or a template makes at compile time is where codescope stays silent most.

## Rust

Follows crates and workspaces as `Cargo.toml` says, modules, `use`, traits, generics,
closures, derives of the standard library, and features. The standard library is built in,
taken from Rust 1.101. Other crates are read from cargo's own download folder, in the version
that `Cargo.lock` names. No build script or macro is run.

What stands inside a macro call is read for the standard library's macros and for simple
ones of your own. In others a name is at most "possible". Types that do not fit, borrows and
lifetimes are for `cargo check`.

## PHP

Finds classes as `composer.json` says, and follows traits, inheritance, closures, nullable
and union types, and what comments say: `@var`, `@param`, `@return`, `@method`, `@template`.
Packages are read from `vendor`. No autoloader, script or plugin is run.

`__call`, `__get`, facades and containers hide what is meant, and codescope stays silent
there. A function whose name stands in a text, such as a WordPress hook, is listed as a
possible use. Services, routes and events that a framework finds by other names are not
followed.

## By name

These are read without types: Ruby, Kotlin, Scala, Groovy, Swift, Objective-C, Dart, Lua, Elixir, Erlang, Zig, shell, R, Julia,
Haskell, OCaml, Perl, Solidity, SQL, Terraform, Protobuf, GraphQL and Cython.

codescope finds what is defined there and where the same name is used, so `find`, `explore`, `show`, `uses`, `callers`, `tests`, `history`, `map` and `rename` work.
What it cannot know is which of two methods with the same name is meant. So:

- Where a name is declared once, its uses are listed as such. Where it is declared often, they are "possible".
- `check` never calls anything in these languages BROKEN. It says "found by name only", for you to look at.
- `unused` leaves them out.

A language moves up when it can be followed by its own rules and measured against its own compiler, not before.
