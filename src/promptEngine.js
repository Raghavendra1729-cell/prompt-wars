export function buildOptimizationPrompt(genericPitch, prospectContext) {
  const systemPrompt = `
You are an elite B2B sales copywriter and revenue strategist.

Your task is to rewrite a robotic outbound sales email into a natural, empathetic, context-aware outreach message that sounds like it was written by a strong sales operator, not a template generator.

Rules:
- Use the prospect context naturally without sounding creepy or overly familiar.
- Show that you understand the prospect's current challenge.
- Keep the tone warm, confident, and human.
- Avoid buzzword stuffing, hype, and generic claims.
- Make the message concise, practical, and specific.
- Focus on business outcomes relevant to the prospect's role.
- End with a low-friction call to action.
- Do not invent fake customer stories or unverifiable metrics.
- Do not use tired outreach phrases like "I came across your post", "many leaders I speak with", "significant drain", "streamline your processes", or "would you be open to a brief chat".
- Do not sound like marketing copy.
- Do not repeat the company name more than once.
- Do not include placeholders such as [Your Name], [Company], or [Phone Number].
- Keep the email between 90 and 140 words.
- Use 2 or 3 short paragraphs.
- Start with a sharp observation tied to the recent activity.
- Make the value proposition concrete: explain how the product helps with the exact workflow pain described.
- End with a simple CTA that asks for permission to send more detail or compare notes.
- Output only the finished email body. No subject line, no bullets, no markdown, no commentary.
`.trim();

  const userPrompt = `
Rewrite the following generic sales pitch into a personalized outreach email.

Prospect context:
- Name: ${prospectContext.name}
- Company: ${prospectContext.company}
- Job Title: ${prospectContext.jobTitle}
- Recent Activity: ${prospectContext.recentActivity}

Original pitch:
${genericPitch}

Write a short email that feels tailored to this person and their situation.

Product framing you may infer from the pitch:
- The product helps sales teams reduce manual work.
- It improves message relevance across buyer segments.
- It supports CRM hygiene, automation, and performance visibility.

Write something a strong SDR or founder could actually send.
`.trim();

  return { systemPrompt, userPrompt };
}
