import { NextResponse } from "next/server";

export async function POST() {
  const base = process.env.BRIDGE_BASE!;
  const name = process.env.WEBHOOK_HEADER_NAME || "";
  const value = process.env.WEBHOOK_HEADER_VALUE || "";
  const payload: any = { url: `${base}/api/webhooks` };
  if (name && value) payload.header = { name, value };

  const r = await fetch(`${base}/api/webhooks/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  const text = await r.text();
  try { return NextResponse.json(JSON.parse(text), { status: r.status }); }
  catch { return new NextResponse(text, { status: r.status }); }
}

