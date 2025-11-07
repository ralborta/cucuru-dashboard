import { NextResponse } from "next/server";

export async function GET() {
  const base = process.env.BRIDGE_BASE!;
  const r = await fetch(`${base}/api/webhooks/endpoint`, { cache: "no-store" });
  const text = await r.text();
  try { return NextResponse.json(JSON.parse(text), { status: r.status }); }
  catch { return new NextResponse(text, { status: r.status }); }
}

export async function DELETE() {
  const base = process.env.BRIDGE_BASE!;
  const r = await fetch(`${base}/api/webhooks/endpoint`, { method: "DELETE", cache: "no-store" });
  const text = await r.text();
  try { return NextResponse.json(JSON.parse(text), { status: r.status }); }
  catch { return new NextResponse(text, { status: r.status }); }
}

