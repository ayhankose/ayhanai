import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
import { demoReply, examples } from "./demo-en.ts";

if (process.argv.length > 2) {
  console.error("Usage: node cli.mjs");
  process.exitCode = 1;
} else {
  const interactive = Boolean(stdin.isTTY && stdout.isTTY);
  const lines = createInterface({ input: stdin, output: stdout, prompt: "You › " });
  let previous;

  function showExamples() {
    console.log("AyhanAI · Offline chat demo\n");
    examples.forEach(({ prompt }, i) => console.log(`${i + 1}  ${prompt}`));
    console.log("\nPick a number or write a message. Use /new to reset or /exit to quit.\n");
  }

  if (interactive) {
    showExamples();
    lines.prompt();
  }
  for await (const line of lines) {
    const input = line.trim();
    if (input === "/exit") break;
    if (input === "/new") {
      previous = undefined;
      showExamples();
    } else if (input) {
      const example = examples.find((_, i) => String(i + 1) === input);
      previous = demoReply(example?.prompt ?? input, previous);
      console.log(`\nAyhanAI › ${previous}\n`);
    }
    if (interactive) lines.prompt();
  }
}
