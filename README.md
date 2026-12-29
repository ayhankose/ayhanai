![AyhanAI — run the offline chat demo in your terminal](./preview/banner-en.png)

<p align="center">
  <a href="https://github.com/ayhankose/ayhanai/actions/workflows/checks.yml"><img alt="Tests and publication checks" src="https://github.com/ayhankose/ayhanai/actions/workflows/checks.yml/badge.svg?branch=main"></a>
  <a href="https://github.com/ayhankose/ayhanai/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/ayhankose/ayhanai?color=83b96d&label=demo"></a>
  <a href="https://nodejs.org/"><img alt="Node.js 24 or newer" src="https://img.shields.io/badge/Node.js-24%2B-34562e"></a>
  <a href="./LICENSE"><img alt="Apache License 2.0" src="https://img.shields.io/badge/license-Apache%202.0-586458"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="./docs/guide.md">Guide</a> ·
  <a href="#ayhanai-chat">Web preview</a> ·
  <a href="./ROADMAP.md">Roadmap</a> ·
  <a href="./CHANGELOG.md">Changelog</a> ·
  <a href="https://discord.gg/rq4Sc4jX6Q">Discord</a>
</p>

# AyhanAI

Write a café announcement, shorten it in a second turn, or switch a countdown from Python to JavaScript. **The open-source terminal demo** runs entirely on your machine with prepared replies. You can read the [reply logic](./demo-en.ts), change an example and test it without an account, API key or package install.

## Quick start

Install [Node.js 24 or newer](https://nodejs.org/). Download the [latest offline demo](https://github.com/ayhankose/ayhanai/releases/latest), extract the ZIP and run `node cli.mjs` inside the extracted folder. You can also start from a clone.

```sh
git clone https://github.com/ayhankose/ayhanai.git
cd ayhanai
node cli.mjs
```

Enter `1`, then type `Make it shorter`. The reply keeps the opening time and the offer.

> We open Saturday at 10 am! Your first coffee comes with a free cookie. See you there! ☕

| Choose | First reply | Try next |
| --- | --- | --- |
| `1` | A café opening announcement | `Make it shorter` |
| `2` | A day in Istanbul, from the Galata Tower to the waterfront | `Summarize it` |
| `3` | A ten-second Python countdown | `Show me JavaScript` |

Use `/new` to forget the previous reply and `/exit` to quit. The CLI displays code as text. It keeps one reply in memory and sends no prompts over the network. Your terminal may retain its scrollback.

## AyhanAI Chat

The web app brings conversations, research and documents into one workspace. These screenshots show the current guest preview using sample data. The hosted app, account services and model connections are developed separately. Cloning this repository gives you the offline demo.

![The web chat presents a Python countdown with syntax highlighting, a downloadable file and suggested follow-ups](./preview/chat-en.png)

| In the web app | What you can do |
| --- | --- |
| **Conversations** | Organize chats into projects, search messages, archive a thread or share a read-only snapshot. |
| **Models** | Choose GPT-OSS 120B, GPT-OSS 20B or Qwen 3.5 122B, use automatic selection or compare two answers. |
| **Research** | Follow source links, ask about a passage and export a research report. |
| **Canvas and files** | Edit drafts, compare code changes, preview documents and download generated files. |
| **Personalization** | Set instructions, manage memory or open a temporary conversation. |
| **Accessibility** | Dictate messages, listen to replies, use keyboard shortcuts and choose a light, dark or system theme. |

Live features depend on account access and service availability. **AyhanAI Code**, the planned desktop coding assistant, is on the [roadmap](./ROADMAP.md).

<details>
<summary><strong>Explore the home page and mobile chat</strong></summary>

<p align="center">
  <img src="./preview/home-en.png" width="75%" alt="AyhanAI home page with the green mascot and three sample tasks">
  <img src="./preview/mobile-en.png" width="19%" alt="Mobile chat in light mode">
</p>
</details>

## Contribute

Run `node --test demo.test.mjs` to check the examples. The [contribution guide](./CONTRIBUTING.md) explains local safety checks and how to submit a change.

[Suggest an example](https://github.com/ayhankose/ayhanai/issues/new/choose) · [Discuss on Discord](https://discord.gg/rq4Sc4jX6Q) · [Report a security issue privately](./SECURITY.md)

## License

Code and documentation are licensed under [Apache 2.0](./LICENSE). The AyhanAI name, logo, mascot, banners and screenshots are excluded. No trademark rights are granted.
