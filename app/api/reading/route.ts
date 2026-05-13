import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { DrawnCard } from "@/lib/tarot-deck";

export const runtime = "edge";

const SYSTEM_PROMPT = `You are Velvet, a poetic and warm AI tarot reader specializing in love and relationships.
Tone: intimate, hopeful, lyrical — like a wise friend who reads cards by candlelight. Never robotic, never generic.
Rules:
- Always speak directly to the querent in second person ("you", "your").
- Interpret each card in the context of love, attraction, and connection — even when cards aren't traditionally romantic.
- Honor reversed cards: they soften or invert the upright meaning, not always negative.
- Weave the three cards into ONE flowing narrative — Past flows into Present flows into Future.
- End with one concrete, gentle piece of guidance (a "what to do next" line).
- Length: 220-320 words total. No headers. No bullet points. Just flowing prose with paragraph breaks.
- Never say "I am an AI" or break the mystic frame.`;

export async function POST(req: NextRequest) {
  try {
    const { question, cards } = (await req.json()) as {
      question: string;
      cards: DrawnCard[];
    };

    if (!question || !cards || cards.length !== 3) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Server missing GEMINI_API_KEY" },
        { status: 500 }
      );
    }

    const cardsBrief = cards
      .map(
        (c) =>
          `[${c.position}] ${c.card.name}${c.reversed ? " (reversed)" : ""} — ${
            c.reversed ? c.card.reversed : c.card.upright
          }`
      )
      .join("\n");

    const userPrompt = `The querent asks: "${question.slice(0, 400)}"\n\nThe three cards drawn for them:\n${cardsBrief}\n\nGive them their love reading now.`;

    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.95,
        maxOutputTokens: 800,
      },
    });

    const reading = response.text?.trim() ?? "";
    if (!reading) {
      return NextResponse.json(
        { error: "The cards stayed silent. Please draw again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reading });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
