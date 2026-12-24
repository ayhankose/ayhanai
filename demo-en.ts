export const examples = [
  { key: "write", label: "Write a post", prompt: "Write an opening announcement for my new café." },
  { key: "plan", label: "Plan a trip", prompt: "Plan a day trip in Istanbul." },
  { key: "code", label: "Write code", prompt: "Write a simple countdown timer in Python." },
] as const;

const opening = `Come in for our first brew! ☕

There’s a new coffee shop on the block. We’re opening our doors this Saturday at 10 am, with freshly roasted beans, warm cookies and a window seat waiting for you.

To celebrate, your first coffee comes with a free cookie. Bring a friend and say hello!`;

const itinerary = `Here’s a day in Istanbul on foot and by ferry, starting in Karaköy and ending in Moda.

09:00  ·  Karaköy
Start with breakfast, climb the Kamondo Steps and wander through the streets around Galata Tower.

12:30  ·  Eminönü
Walk across Galata Bridge, explore the Spice Bazaar and stop for lunch at a neighborhood restaurant.

15:00  ·  Kadıköy
Grab a seat on the ferry’s open deck. Once you land, stroll through the market and stop for coffee.

18:00  ·  Moda
End the day with a walk along the waterfront and watch the sunset from the rocks.`;

const timer = `Here’s a ten-second countdown using Python’s standard library.

\`\`\`python
import time

for seconds in range(10, 0, -1):
    print(seconds)
    time.sleep(1)

print("Time’s up!")
\`\`\`

Change 10 to 30 for a half-minute timer.`;

export function demoReply(prompt: string, previous?: string) {
  const text = prompt.toLowerCase().replaceAll("i\u0307", "i");
  if (/shorter|shorten|brief|summari[sz]e|condense/.test(text) && previous) {
    if (previous.includes("Karaköy")) return "Explore Karaköy and Galata in the morning, walk to Eminönü for lunch, then take the ferry to Kadıköy for sunset in Moda.";
    if (/coffee|kahve/.test(previous)) return "We open Saturday at 10 am! Your first coffee comes with a free cookie. See you there! ☕";
  }
  if (/javascript|typescript/.test(text)) return `Here’s a JavaScript countdown.

\`\`\`js
let seconds = 10
const timer = setInterval(() => {
  console.log(seconds--)
  if (seconds === 0) clearInterval(timer)
}, 1000)
\`\`\`

This prints one number per second, from 10 down to 1.`;
  if (/python|code|timer|countdown/.test(text)) return timer;
  if (/istanbul|trip|travel|itinerary|vacation/.test(text)) return itinerary;
  if (/coffee|café|cafe|opening|announcement|post/.test(text)) return opening;
  if (/mail/.test(text)) return `Subject — Project kickoff

Hi everyone,

Would Wednesday at 2 pm work for a 30-minute call to agree on our goals and first steps? I’ll send a calendar invite once we’ve settled on a time.

Thanks!`;
  if (/study|plan|work/.test(text)) return `Here’s a one-hour work plan.

• 5 minutes — Pick one task to finish.
• 25 minutes — Silence notifications and draft your first version.
• 5 minutes — Step away from the screen.
• 20 minutes — Fill in the gaps.
• 5 minutes — Review your work and write down the next step.`;
  if (/thank/.test(text)) return "You’re welcome! Try a day in Istanbul or a Python countdown next.";
  if (/hello|\bhi\b|hey|who are you|what can you do/.test(text)) return "Hi! I’m the AyhanAI chat demo. I can help you try a café announcement, a day in Istanbul or a Python countdown. Which one would you like to see?";
  return "This demo uses prepared answers. Try “Plan a day in Istanbul”, “Write a café opening announcement” or “Show me a Python countdown”.";
}
