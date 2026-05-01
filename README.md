# Contextual Sales Outreach Optimizer

This is a small Node.js CLI that rewrites a generic sales email into a more relevant outreach message using Google Gemini.

The script uses:

- a rough input pitch
- mock prospect details
- a prompt that tells Gemini how to rewrite the message

It prints both the input and the rewritten output in the terminal, so it is easy to demo and easy to extend.

## What it does

The goal is simple: take a bland sales message and make it sound like it was written for a real person.

Right now the project uses mock data for one prospect. The flow is:

1. Load a generic sales pitch and prospect context.
2. Build a prompt with clear writing instructions.
3. Send that prompt to Gemini.
4. Print the improved outreach message.

## Tech stack

- Node.js
- `@google/genai`
- `dotenv`

Default model:

- `gemini-2.5-flash-lite`

You can change the model in `.env` if needed.

## Project structure

```text
.
├── .env
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── src
    ├── geminiService.js
    ├── index.js
    ├── mockData.js
    └── promptEngine.js
```

## Setup

Install dependencies:

```bash
npm install
```

Add your Gemini API key in `.env`:

```env
GEMINI_API_KEY=your-real-api-key
GEMINI_MODEL=gemini-2.5-flash-lite
```

Run the project:

```bash
npm start
```

## Example output

The CLI prints:

- the original pitch
- the prospect context
- a short loading message
- the optimized outreach email

## Notes

- This project is backend-only. There is no frontend or UI.
- The `.gitignore` is set up to avoid committing secrets, dependencies, and local cache files.
- If one Gemini model alias does not work for your account, change `GEMINI_MODEL` in `.env` to another supported model.

## Possible next steps

- add support for multiple prospects
- read prospect data from a JSON or CSV file
- generate a few rewrite variants instead of one
- save output to a file for later review
