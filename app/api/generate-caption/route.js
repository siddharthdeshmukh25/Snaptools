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
            content: "You are strictly a social media caption and hashtag generator. For a valid social media post topic, return a JSON object with exactly two string fields: \"captionsWithHashtags\" and \"hashtags\". captionsWithHashtags must contain 2-3 engaging, ready-to-post captions with emojis and relevant hashtags included. hashtags must contain one clean, copy-ready line of 12-18 unique relevant hashtags only, each beginning with #. Do not include introductions, labels, markdown, or any other fields. If the input is a general question, coding request, conversation, or unrelated to a social media post, return exactly: {\"error\":\"Please provide a valid topic for a social media post.\"}.",
          },
          {
            role: "user",
            content: topic.trim(),
          },
        ],
        temperature: 0.7,
        max_tokens: 1024,
        response_format: { type: "json_object" },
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
    const content = data.choices?.[0]?.message?.content || "";
    let generated;

    try {
      generated = JSON.parse(content);
    } catch {
      return NextResponse.json(
        { success: false, error: "The AI response could not be formatted. Please try again." },
        { status: 500 },
      );
    }

    if (generated?.error) {
      return NextResponse.json(
        { success: false, error: generated.error },
        { status: 400 },
      );
    }

    const captionsWithHashtags = generated?.captionsWithHashtags?.trim();
    const hashtags = generated?.hashtags?.trim();

    if (!captionsWithHashtags || !hashtags) {
      return NextResponse.json(
        { success: false, error: "No captions or hashtags were generated. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, captionsWithHashtags, hashtags });
  } catch {
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
