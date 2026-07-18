import { NextResponse } from "next/server";

const DRIVE_FILE_ID_PATTERN = /(?:\/d\/|[?&]id=)([a-zA-Z0-9_-]+)/;

export async function POST(request) {
  let inputUrl;

  try {
    ({ inputUrl } = await request.json());
  } catch {
    return NextResponse.json(
      { success: false, error: "Please provide a valid JSON request body." },
      { status: 400 },
    );
  }

  if (typeof inputUrl !== "string" || !inputUrl.trim()) {
    return NextResponse.json(
      { success: false, error: "Please enter a Google Drive link." },
      { status: 400 },
    );
  }

  const match = inputUrl.trim().match(DRIVE_FILE_ID_PATTERN);

  if (!match?.[1]) {
    return NextResponse.json(
      { success: false, error: "This does not look like a valid Google Drive file link." },
      { status: 400 },
    );
  }

  const directLink = `https://drive.google.com/uc?export=download&id=${match[1]}`;

  return NextResponse.json({ success: true, directLink });
}
