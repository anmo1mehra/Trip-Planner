import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const MODELS = [
  "gemini-2.5-flash",
  "gemini-3.1-flash-lite",
  "gemini-3.5-flash",
];

function buildPrompt(city: string, days: number, budget: number): string {
  return `You are an expert India travel planner.

Create a ${days}-day itinerary for ${city}, India. Total budget: ₹${budget.toLocaleString("en-IN")}.

Use markdown with:
## Trip Overview
${Array.from({ length: days }, (_, i) => `## Day ${i + 1}
Morning, afternoon, evening activities with costs. Local food spots. One hidden gem. Transport tips. Day total in ₹.`).join("\n")}
## Budget Summary (table: Category | Cost ₹)
## Packing Tips (3-4 bullets)
## Pro Tips (3 local insider tips)

Keep it realistic for the budget. Use specific place names. Prefer local experiences.`;
}

async function generateWithFallback(apiKey: string, prompt: string): Promise<string> {
  const genAI = new GoogleGenerativeAI(apiKey);
  let lastError: Error | null = null;

  for (const modelName of MODELS) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      const text = result.response.text();

      if (text) return text;
    } catch (error) {
      lastError = error instanceof Error ? error : new Error("Generation failed.");
      const isRetryable =
        lastError.message.includes("429") ||
        lastError.message.includes("404") ||
        lastError.message.includes("not found");

      if (!isRetryable) throw lastError;
    }
  }

  throw lastError ?? new Error("Failed to generate itinerary.");
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured. Add it to your .env.local file." },
      { status: 500 }
    );
  }

  let body: { city?: string; days?: number; budget?: number };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { city, days, budget } = body;

  if (!city?.trim()) {
    return NextResponse.json({ error: "City is required." }, { status: 400 });
  }

  if (!days || days < 1 || days > 14) {
    return NextResponse.json(
      { error: "Days must be between 1 and 14." },
      { status: 400 }
    );
  }

  if (!budget || budget < 1000) {
    return NextResponse.json(
      { error: "Budget must be at least ₹1,000." },
      { status: 400 }
    );
  }

  const prompt = buildPrompt(city.trim(), days, budget);

  try {
    const itinerary = await generateWithFallback(apiKey, prompt);
    return NextResponse.json({ itinerary });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to generate itinerary.";

    if (message.includes("429")) {
      return NextResponse.json(
        {
          error:
            "Gemini free tier limit reached. Wait a few minutes and try again, or create a new API key at aistudio.google.com/apikey.",
        },
        { status: 429 }
      );
    }

    if (message.includes("API_KEY_INVALID") || message.includes("400")) {
      return NextResponse.json(
        {
          error:
            "Invalid API key. Create a new key at aistudio.google.com/apikey — it should start with AIza...",
        },
        { status: 401 }
      );
    }

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
