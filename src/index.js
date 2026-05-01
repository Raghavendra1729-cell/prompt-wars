import "dotenv/config";

import { optimizeMessage } from "./geminiService.js";
import { genericPitch, prospectContext } from "./mockData.js";
import { buildOptimizationPrompt } from "./promptEngine.js";

function divider(label) {
  return `\n==================== ${label} ====================`;
}

function printJson(data) {
  console.log(JSON.stringify(data, null, 2));
}

async function main() {
  console.log("\nContextual Sales Outreach Optimizer");
  console.log("AI Productivity Assistant");

  console.log(divider("ORIGINAL PITCH"));
  console.log(genericPitch);

  console.log(divider("PROSPECT CONTEXT"));
  printJson(prospectContext);

  console.log(divider("OPTIMIZATION STATUS"));
  console.log("Calling Gemini to personalize the outreach message...\n");

  const prompt = buildOptimizationPrompt(genericPitch, prospectContext);
  const optimizedMessage = await optimizeMessage(prompt);

  console.log(divider("OPTIMIZED OUTREACH"));
  console.log(optimizedMessage);
  console.log("");
}

main().catch((error) => {
  console.error(divider("ERROR"));
  console.error(error.message);
  process.exit(1);
});
