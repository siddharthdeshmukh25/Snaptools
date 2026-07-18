import { NextResponse } from "next/server";

export async function POST(request) {
  let prompt;

  try {
    ({ prompt } = await request.json());
  } catch {
    return NextResponse.json(
      { success: false, error: "Please provide a valid JSON request body." },
      { status: 400 },
    );
  }

  if (typeof prompt !== "string" || !prompt.trim()) {
    return NextResponse.json(
      { success: false, error: "Please enter a prompt for your cold email." },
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
            content: "1. ROLE: Strictly B2B Cold Email Copywriter. Write emails only.\n2. GUARDRAIL: If input is conversational (e.g., 'hi'), a question, or unrelated to business/pitching, reply EXACTLY: '❌ Please provide a valid business offer, service, or pitch.'\n3. FORMAT: Output ONLY 'Subject:' and the email body. NO intros, NO outros, NO conversational filler."
          },
          {
            role: "user",
            content: prompt.trim(),
          },
        ],
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { success: false, error: errorData.error?.message || "Failed to generate email. Please try again." },
        { status: response.status },
      );
    }

    const data = await response.json();
    const email = data.choices?.[0]?.message?.content || "";

    if (!email) {
      return NextResponse.json(
        { success: false, error: "No email was generated. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, email });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
