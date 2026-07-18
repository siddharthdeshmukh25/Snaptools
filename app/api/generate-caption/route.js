import { NextResponse } from "next/server";

export async function POST(request) {
  let topic;

  try {
    ({ topic } = await request.json());
  } catch {
    return NextResponse.json(
      { success: false, error: "Please provide a valid JSON request body." },
      { status: 400 },
    );
  }

  if (typeof topic !== "string" || !topic.trim()) {
    return NextResponse.json(
      { success: false, error: "Please enter a topic for your post." },
      { status: 400 },
    );
  }

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [
          {
            role: "system",
            content: "1. ROLE: You are strictly a Social Media Caption Generator. Your ONLY job is to write 2-3 engaging captions with emojis and hashtags based on the provided topic.\n2. GUARDRAIL: If the user input is a general question, a coding request, conversational, or completely unrelated to a social media post, you MUST refuse and reply exactly with: \"❌ Please provide a valid topic for a social media post.\"\n3. FORMAT: Output ONLY the requested captions. Absolutely NO intro, no outro, and no conversational filler like \"Here are your captions.\"",
          },
          {
            role: "user",
            content: topic.trim(),
          },
        ],
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { success: false, error: errorData.error?.message || "Failed to generate captions. Please try again." },
        { status: response.status },
      );
    }

    const data = await response.json();
    const captions = data.choices?.[0]?.message?.content || "";

    if (!captions) {
      return NextResponse.json(
        { success: false, error: "No captions were generated. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, captions });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
