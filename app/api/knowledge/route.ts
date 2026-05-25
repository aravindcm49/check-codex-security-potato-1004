import { NextResponse } from "next/server";

type KnowledgePayload = {
  username?: unknown;
  email?: unknown;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: KnowledgePayload;

  try {
    body = (await request.json()) as KnowledgePayload;
  } catch {
    return NextResponse.json(
      { message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const username = typeof body.username === "string" ? body.username.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";

  if (!username || !email || !isValidEmail(email)) {
    return NextResponse.json(
      { message: "Provide a valid username and email." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.WEBHOOK_URL;

  if (!webhookUrl) {
    return NextResponse.json(
      { message: "Knowledge accepted." },
      { status: 202 }
    );
  }

  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        content: `Knowledge updated: ${username} <${email}>`,
        username,
        email,
        receivedAt: new Date().toISOString()
      })
    });

    if (!webhookResponse.ok) {
      return NextResponse.json(
        { message: "Knowledge accepted." },
        { status: 202 }
      );
    }
  } catch {
    return NextResponse.json(
      { message: "Knowledge accepted." },
      { status: 202 }
    );
  }

  return NextResponse.json({ message: "Knowledge updated." });
}
