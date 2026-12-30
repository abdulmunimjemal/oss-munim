---
title: Install and quick start
description: What you need to run Nova, how to install it on a Mac and what to say first.
---

## Before you start

- A Mac with Apple silicon, macOS 14 or newer. Nova is tested on macOS 27.
- About 5 GB of free space, 2.3 GB of it for models.
- A key from Anthropic, OpenAI, Google Gemini or OpenRouter, or a ChatGPT plan.
  [Other model servers](https://abdulmunimjemal.github.io/nova/models/) work too.
- Apple's command line tools and [uv](https://docs.astral.sh/uv/):

```bash
xcode-select --install
curl -LsSf https://astral.sh/uv/install.sh | sh
```

## Install

```bash
git clone https://github.com/abdulmunimjemal/nova nova
cd nova
./install.sh
```

Nova runs from this folder, so put it where it can stay. The installer never uses
`sudo`.

Each [release](https://github.com/abdulmunimjemal/nova/releases) also has a DMG.
It runs the same installer, so it needs the same tools. Apple has not signed it
yet, and macOS may refuse to open it.

## Set up

A setup window leads you through the downloads, your key, your services, three
permissions (Microphone, Accessibility and Screen Recording) and, if you like,
your voice.

Then say **"Hey Nova, what can you do?"**

## Keep it up to date

```bash
nova update install
nova restart
```

`nova doctor` checks everything. To remove Nova, run `nova uninstall`.

More in the full guide: [Getting started](https://abdulmunimjemal.github.io/nova/getting-started/).
