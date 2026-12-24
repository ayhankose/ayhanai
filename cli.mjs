import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
import * as english from "./demo-en.ts";
import * as turkish from "./demo.ts";

const tr = process.argv.includes("--tr");
const { demoReply, examples } = tr ? turkish : english;
const lines = createInterface({ input: stdin, output: stdout, prompt: tr ? "Sen › " : "You › " });
const interactive = Boolean(stdin.isTTY && stdout.isTTY);
let previous;

function showExamples() {
  console.log(tr ? "AyhanAI · Çevrimdışı sohbet demosu\n" : "AyhanAI · Offline chat demo\n");
  examples.forEach(({ prompt }, i) => console.log(`${i + 1}  ${prompt}`));
  console.log(tr
    ? "\nBir numara seç veya bir mesaj yaz. /yeni ile baştan başla, /çık ile kapat.\n"
    : "\nPick a number or type a message. Use /new to reset or /exit to quit.\n");
}

if (interactive) {
  showExamples();
  lines.prompt();
}

for await (const line of lines) {
  const input = line.trim();
  if (input === "/çık" || input === "/cik" || input === "/exit") break;
  if (input === "/yeni" || input === "/new") {
    previous = undefined;
    showExamples();
  } else if (input) {
    const example = examples.find((_, i) => String(i + 1) === input);
    previous = demoReply(example?.prompt ?? input, previous);
    console.log(`\nAyhanAI › ${previous}\n`);
  }
  if (interactive) lines.prompt();
}
