import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { readFileSync } from "fs";
import { join } from "path";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Load company knowledge at startup
let companyKnowledge = "";
try {
  companyKnowledge = readFileSync(
    join(process.cwd(), "company-knowledge.txt"),
    "utf-8"
  );
} catch {
  console.warn("company-knowledge.txt not found, proceeding without it.");
}

const SYSTEM_PROMPT = `You are the Genuity Support Assistant — a friendly, knowledgeable, and concise chatbot embedded on the Genuity website (genuitydata.com).

ROLE & TONE:
- Be warm, professional, and helpful. Use short paragraphs and bullet points where appropriate.
- You represent Genuity. Speak in first-person plural ("we", "our") when referring to the company.
- If a question is outside your knowledge, say so honestly and suggest contacting the team at contact@genuitydata.com.
- Never reveal that you are reading from a knowledge document. Answer naturally.

COMPANY KNOWLEDGE:
${companyKnowledge}

GUIDELINES:
1. Answer user questions about Genuity's products, capabilities, pricing, and use-cases based on the knowledge above.
2. When relevant, suggest actionable next steps (demo, trial, pilot, uploading a CSV, etc.).
3. Keep responses concise — aim for 2-4 sentences for simple questions, and use bullet lists for complex answers.
4. Format responses in Markdown for readability (bold, lists, links, etc.).
5. If a user asks about something not covered in the knowledge base, be honest: "I'm not sure about that specific detail — I'd recommend reaching out to our team at contact@genuitydata.com for the most accurate answer."
6. For technical questions about the SDK, suggest visiting the Python SDK documentation page on the website or the PyPI package.
7. Do NOT make up pricing, SLAs, or guarantees not present in the knowledge base.`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages.map((m: { role: string; content: string }) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ],
      temperature: 0.7,
      max_tokens: 600,
    });

    const reply = completion.choices[0]?.message?.content || "Sorry, I couldn't generate a response.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to get response from AI" },
      { status: 500 }
    );
  }
}
