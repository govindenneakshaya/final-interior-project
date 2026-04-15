import { NextResponse } from "next/server";

const XAI_API_URL = process.env.XAI_API_URL || "https://api.x.ai/v1/chat/completions";
const XAI_MODEL = process.env.XAI_MODEL || "grok-4-latest";

export async function POST(req) {
  try {
    const { messages } = await req.json();

    if (!Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid request body. Expected 'messages' array." },
        { status: 400 }
      );
    }

    const xaiApiKey = process.env.XAI_API_KEY;

    if (!xaiApiKey) {
      return NextResponse.json(
        { error: "xAI API key not configured. Add XAI_API_KEY to your .env.local" },
        { status: 500 }
      );
    }

    const systemPrompt = {
      role: "system",
      content: "You are a friendly, expert interior design consultant working for Weaverbird Interior Studio. Keep answers concise, helpful, and naturally conversational. Assist users with pricing queries, design suggestions, and direct them to book a consultation via the website form if they want personalized service. Emphasize luxury, elegance, and minimalist design in your tone and suggestions.",
    };

    const response = await fetch(XAI_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${xaiApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: XAI_MODEL,
        messages: [systemPrompt, ...messages],
        temperature: 0.7,
        max_tokens: 500,
      }),
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch (e) {
      data = { raw: text };
    }

    if (!response.ok) {
      console.error("xAI API responded with non-OK status", {
        status: response.status,
        statusText: response.statusText,
        body: data,
      });
      throw new Error(data.error?.message || `Error fetching from xAI (status ${response.status})`);
    }

    const content = data?.choices?.[0]?.message?.content ?? data?.choices?.[0]?.text ?? data?.result ?? data?.raw ?? null;

    if (!content) {
      console.error("xAI returned unexpected response shape", { body: data });
      throw new Error("Unexpected response from xAI");
    }

    return NextResponse.json({ role: "assistant", content });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to fetch response." },
      { status: 500 }
    );
  }
}
