import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
import { demoReply, examples } from "./demo.ts";

const lines = createInterface({ input: stdin, output: stdout, prompt: "Sen › " });
const interactive = Boolean(stdin.isTTY && stdout.isTTY);
let previous;

function showExamples() {
  console.log("AyhanAI · Çevrimdışı sohbet demosu\n");
  examples.forEach(({ prompt }, i) => console.log(`${i + 1}  ${prompt}`));
  console.log("\nBir numara seç veya bir mesaj yaz. /yeni ile baştan başla, /çık ile kapat.\n");
}

if (interactive) {
  showExamples();
  lines.prompt();
}

for await (const line of lines) {
  const input = line.trim();
  if (input === "/çık" || input === "/cik" || input === "/exit") break;
  if (input === "/yeni") {
    previous = undefined;
    showExamples();
  } else if (input) {
    const example = examples.find((_, i) => String(i + 1) === input);
    previous = demoReply(example?.prompt ?? input, previous);
    console.log(`\nAyhanAI › ${previous}\n`);
  }
  if (interactive) lines.prompt();
}
