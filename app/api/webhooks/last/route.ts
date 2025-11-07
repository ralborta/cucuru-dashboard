import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const base = process.env.BRIDGE_BASE!;
  const params = req.nextUrl.searchParams.toString();
  const r = await fetch(`${base}/api/webhooks/last?${params}`, { cache: "no-store" });
  const data = await r.json();
  return NextResponse.json(data, { status: r.status });
}

