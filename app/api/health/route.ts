import { NextResponse } from "next/server";

export async function GET() {
  const base = process.env.BRIDGE_BASE!;
  const r = await fetch(`${base}/health`, { cache: "no-store" });
  const data = await r.json();
  return NextResponse.json(data, { status: r.status });
}

