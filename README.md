<p align="center">
  <a href="./README.tr.md">Türkçe</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#roadmap">Roadmap</a> ·
  <a href="https://discord.gg/rq4Sc4jX6Q">Discord</a> ·
  <a href="https://github.com/ayhankose/ayhanai/issues">Issues</a>
</p>

![AyhanAI web preview with the green TV mascot and three conversation starters](./preview/home-en.png)

# AyhanAI

AyhanAI is a bilingual assistant for writing, planning and coding. Start with a rough idea, ask for a shorter draft, or explore a code example in **English or Turkish**.

**Try it today in your terminal.** The open-source demo runs offline on Node.js 24+, with no API key, account or package installation. It uses the same prepared replies as the guest preview.

## Quick start

```sh
git clone https://github.com/ayhankose/ayhanai.git
cd ayhanai
node cli.mjs
```

For Turkish, run `node cli.mjs --tr`. To skip Git, [download the source](https://github.com/ayhankose/ayhanai/archive/refs/heads/main.zip), extract it and run the same Node command inside the folder.

| Try | Then ask | What you'll see |
| --- | --- | --- |
| `1` · Write a post | `Make it shorter` | A café opening announcement condensed to a few lines |
| `2` · Plan a trip | `Summarize it` | A day in Istanbul, from Karaköy to Moda |
| `3` · Write code | `Show me JavaScript` | A countdown in Python, then JavaScript |

Type `/new` to clear the previous reply or `/exit` to quit. The demo displays code without executing it.

<details>
<summary><strong>See a two-turn conversation in the web preview</strong></summary>

![AyhanAI Chat shortening a café announcement](./preview/chat-en.png)

</details>

## Roadmap

| Product | Where it stands |
| --- | --- |
| **AyhanAI CLI** | Available here. The bilingual examples, local reply selection and tests are open source. |
| **AyhanAI Chat** | In the web preview, sign in with Google to customize your profile, language and theme. Search, rename or delete saved chats across devices. Guest chats stay in the current tab. Accounts with live access can select models, attach an image or review a folder of code before sending, and search the web with source links. |
| **AyhanAI Code** | Planned Windows assistant for reviewing project files, suggesting changes and running tests with your approval. |

Our goal is free chat with GPT-OSS 120B without a daily message quota. The offline CLI uses prepared replies and has no usage counter. It does not include access to a hosted model.

## What stays on your device?

The CLI keeps the previous reply in memory for follow-ups. It never writes a chat log or sends a prompt over the network. Your terminal may retain its own scrollback.

The repository contains the [terminal interface](./cli.mjs), [English](./demo-en.ts) and [Turkish](./demo.ts) examples, [tests](./demo.test.mjs) and public documentation. The hosted application, account services and model integrations are maintained separately.

## Get involved

- [Join Discord](https://discord.gg/rq4Sc4jX6Q) to discuss the roadmap in English or Turkish.
- [Suggest an example or report a bug](https://github.com/ayhankose/ayhanai/issues/new/choose). For security concerns, [report privately](./SECURITY.md).
- [Contribute a change](./CONTRIBUTING.md) and run `node --test demo.test.mjs` before opening a pull request.

## License

Copyright 2026 ayhankose. Code and documentation are licensed under [Apache 2.0](./LICENSE). The AyhanAI logo, mascot and product screenshots are excluded. No trademark rights are granted.
