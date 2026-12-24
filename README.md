<p align="center">
  <img src="./logo.png" alt="AyhanAI" width="278">
</p>

<h1 align="center">AyhanAI Chat</h1>
<p align="center">Try the offline chat demo in English or Turkish.</p>
<p align="center">
  <a href="./README.tr.md">Türkçe</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="https://discord.gg/rq4Sc4jX6Q">Discord</a> ·
  <a href="https://github.com/ayhankose/ayhanai/issues">Feedback</a> ·
  <a href="./LICENSE">Apache 2.0</a>
</p>

Write a café announcement, plan a day in Istanbul, or explore a Python countdown. This repository brings the prepared examples from the AyhanAI web demo to your terminal. It runs offline without an account, an API key, or third-party packages.

## Quick start

With Git and Node.js 24 or newer installed, run these commands in a terminal.

```sh
git clone https://github.com/ayhankose/ayhanai.git
cd ayhanai
node cli.mjs
```

For Turkish, run `node cli.mjs --tr`.

Type `2`, then ask `Make it shorter`. You'll get a compact version of the itinerary.

| Input | Result |
| --- | --- |
| `1` | Opening announcement for a coffee shop |
| `2` | A day in Istanbul, from Karaköy to Moda |
| `3` | A ten-second Python countdown |
| `Make it shorter` | A shorter version of the last announcement or itinerary |
| `/new` | Clear the last reply and show the menu |
| `/exit` | Close the demo |

## How it works

The terminal reads your message and selects a prepared reply from the [English](./demo-en.ts) or [Turkish](./demo.ts) examples. It keeps only the last reply in memory for follow-up questions. It does not send messages over the network, save chats to disk, or run the code it prints.

Our goal for AyhanAI Chat is free, unlimited messaging with GPT-OSS 120B. We're also planning AyhanAI Code, a Windows coding assistant. This demo includes sample conversations only. Live model access and the desktop assistant are still in development.

## Contributing

To add an example, include a matching input and expected result in [the tests](./demo.test.mjs). Run the test suite with `node --test demo.test.mjs`.

For bug reports, include your Node.js version, reproduction steps, and expected behavior. Issues are public. Keep personal data, private conversations, and credentials out of reports.

## License

Copyright 2026 ayhankose

The software and documentation in this repository are licensed under the [Apache License 2.0](./LICENSE). The logo (`logo.png`) is excluded from this license. No trademark rights in the AyhanAI brand are granted.
