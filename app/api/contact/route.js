import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request) {
  let formData;

  try {
    formData = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Please submit a valid form." }, { status: 400 });
  }

  const name = typeof formData.name === "string" ? formData.name.trim() : "";
  const email = typeof formData.email === "string" ? formData.email.trim() : "";
  const message = typeof formData.message === "string" ? formData.message.trim() : "";
  const honeypot = typeof formData.website === "string" ? formData.website.trim() : "";

  if (honeypot) return NextResponse.json({ success: true });

  if (!name || !email || !message || !isValidEmail(email)) {
    return NextResponse.json({ success: false, error: "Please enter a valid name, email, and message." }, { status: 400 });
  }

  if (name.length > MAX_NAME_LENGTH || email.length > MAX_EMAIL_LENGTH || message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json({ success: false, error: "Your message is too long. Please shorten it and try again." }, { status: 400 });
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const recipient = process.env.CONTACT_TO_EMAIL;

  if (!smtpUser || !smtpPass || !recipient) {
    console.error("Contact form email configuration is incomplete.");
    return NextResponse.json({ success: false, error: "Contact email is not configured yet. Please try again later." }, { status: 503 });
  }

  const submittedAt = new Date().toISOString();
  const emailText = `New SnapTools contact message\n\nName: ${name}\nEmail: ${email}\nSubmitted: ${submittedAt}\n\nMessage:\n${message}`;

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: smtpUser, pass: smtpPass },
    });

    await transporter.sendMail({
      from: `SnapTools Contact <${smtpUser}>`,
      to: recipient,
      replyTo: email,
      subject: `New contact message from ${name}`,
      text: emailText,
    });

    const sheetUrl = process.env.GOOGLE_SHEET_WEB_APP_URL;
    const sheetSecret = process.env.GOOGLE_SHEET_SECRET;

    if (sheetUrl && sheetSecret) {
      try {
        const sheetResponse = await fetch(sheetUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ name, email, message, submittedAt, secret: sheetSecret }),
        });

        if (!sheetResponse.ok) console.error("Google Sheet contact log failed:", sheetResponse.status);
      } catch (error) {
        console.error("Google Sheet contact log failed:", error);
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form email failed:", error);
    return NextResponse.json({ success: false, error: "We could not send your message right now. Please try again shortly." }, { status: 502 });
  }
}
