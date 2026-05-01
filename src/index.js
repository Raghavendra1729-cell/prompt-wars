import "dotenv/config";
import express from "express";

import { optimizeMessage } from "./geminiService.js";
import { genericPitch, prospectContext } from "./mockData.js";
import { buildOptimizationPrompt } from "./promptEngine.js";

const app = express();
const PORT = process.env.PORT || 8080;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function renderPage({ optimizedMessage }) {
  const formattedContext = escapeHtml(JSON.stringify(prospectContext, null, 2));

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Contextual Sales Outreach Optimizer</title>
    <style>
      :root {
        color-scheme: light;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background: #f4f7fb;
        color: #16202a;
      }

      main {
        max-width: 960px;
        margin: 0 auto;
        padding: 48px 20px 64px;
      }

      .hero {
        margin-bottom: 28px;
      }

      .eyebrow {
        display: inline-block;
        padding: 6px 10px;
        border-radius: 999px;
        background: #dbeafe;
        color: #1d4ed8;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }

      h1 {
        margin: 14px 0 10px;
        font-size: 36px;
        line-height: 1.1;
      }

      .subtitle {
        margin: 0;
        max-width: 720px;
        color: #475569;
        font-size: 16px;
        line-height: 1.6;
      }

      .grid {
        display: grid;
        gap: 18px;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      }

      .card {
        border-radius: 18px;
        padding: 22px;
        box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);
      }

      .before {
        background: #fff7ed;
        border: 1px solid #fdba74;
      }

      .context {
        background: #f8fafc;
        border: 1px solid #cbd5e1;
      }

      .after {
        margin-top: 18px;
        background: #ecfdf5;
        border: 1px solid #86efac;
      }

      h2 {
        margin: 0 0 12px;
        font-size: 14px;
        letter-spacing: 0.05em;
        text-transform: uppercase;
      }

      p,
      pre {
        margin: 0;
        font-size: 15px;
        line-height: 1.7;
        white-space: pre-wrap;
        word-break: break-word;
      }

      pre {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      }
    </style>
  </head>
  <body>
    <main>
      <section class="hero">
        <span class="eyebrow">AI Productivity Assistant</span>
        <h1>Contextual Sales Outreach Optimizer</h1>
        <p class="subtitle">
          A lightweight web demo that rewrites a generic sales email into a more
          personalized outreach message using Google Gemini.
        </p>
      </section>

      <section class="grid">
        <article class="card before">
          <h2>Original Pitch</h2>
          <p>${escapeHtml(genericPitch)}</p>
        </article>

        <article class="card context">
          <h2>Prospect Context</h2>
          <pre>${formattedContext}</pre>
        </article>
      </section>

      <article class="card after">
        <h2>Optimized Outreach</h2>
        <p>${escapeHtml(optimizedMessage)}</p>
      </article>
    </main>
  </body>
</html>`;
}

function renderErrorPage(message) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Contextual Sales Outreach Optimizer</title>
    <style>
      body {
        margin: 0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background: #fff7f7;
        color: #1f2937;
      }

      main {
        max-width: 720px;
        margin: 0 auto;
        padding: 60px 20px;
      }

      .error {
        background: #ffffff;
        border: 1px solid #fca5a5;
        border-radius: 16px;
        padding: 24px;
        box-shadow: 0 10px 30px rgba(127, 29, 29, 0.08);
      }

      h1 {
        margin: 0 0 12px;
        color: #b91c1c;
      }

      p {
        margin: 0;
        line-height: 1.6;
      }
    </style>
  </head>
  <body>
    <main>
      <section class="error">
        <h1>Request failed</h1>
        <p>${escapeHtml(message)}</p>
      </section>
    </main>
  </body>
</html>`;
}

app.get("/", async (_req, res) => {
  try {
    const prompt = buildOptimizationPrompt(genericPitch, prospectContext);
    const optimizedMessage = await optimizeMessage(prompt);

    res.status(200).send(renderPage({ optimizedMessage }));
  } catch (error) {
    res
      .status(500)
      .send(renderErrorPage(error.message || "Unexpected server error."));
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
