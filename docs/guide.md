# Offline demo guide

You need Node.js 24 or newer. Check with `node --version`. Open a terminal in the directory containing `cli.mjs` and run `node cli.mjs`. The demo has no third-party dependencies.

## Try a conversation

1. Enter `2` for a one-day Istanbul itinerary.
2. Type `Summarize it`. The answer keeps the ferry crossing and the evening stop in Moda.
3. Enter `/new`, then type `Summarize it` again. Without a previous reply the demo explains the supported examples.
4. Enter `3` to display Python code. Try `Show me JavaScript` and compare the two timers.
5. Type `/exit` to end the session.

The demo recognizes a small set of phrases and menu choices. It uses prepared text and has no live model or web connection. Only the last reply is kept for a follow-up. The terminal can retain earlier output even after a reset.

## Repeat an example

Pipe one line per turn to reproduce a conversation without the interactive menu.

**macOS or Linux**

```sh
printf '1\nMake it shorter\n/exit\n' | node cli.mjs
```

**Windows PowerShell**

```powershell
@('1', 'Make it shorter', '/exit') | node cli.mjs
```

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Node cannot find the CLI | Open the folder containing `cli.mjs`, then rerun the command. |
| The runtime cannot load a TypeScript file | Verify the Node version and keep `demo-en.ts` beside `cli.mjs`. |
| The menu is missing | Piped input prints replies only. Run the command in an interactive terminal to see the menu. |
| The answer differs from the web app | The terminal only supports the examples included in the download. |

Run `node --test demo.test.mjs` to verify the extracted files. The tests run offline.
