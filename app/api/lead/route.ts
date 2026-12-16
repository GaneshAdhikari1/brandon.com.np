import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead";
export async function POST(request: Request) {
  if (Number(request.headers.get("content-length")) > 16000) return NextResponse.json({ error: "Request is too large." }, { status: 413 });
  let body: unknown;
  try { const raw = await request.text(); if (raw.length > 16000) return NextResponse.json({ error: "Request is too large." }, { status: 413 }); body = JSON.parse(raw); }
  catch { return NextResponse.json({ error: "Please send a valid form." }, { status: 400 }); }
  const result = leadSchema.safeParse(body);
  if (!result.success) return NextResponse.json({ error: "Please check your details.", errors: result.error.flatten().fieldErrors }, { status: 400 });
  if (result.data.website) return NextResponse.json({ error: "Unable to accept this request." }, { status: 400 });
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ error: "Lead submission is not configured. Please try again once the business has enabled this form." }, { status: 503 });
  try {
    const url = new URL(webhook);
    if (url.protocol !== "https:") throw new Error("HTTPS required");
    const { website: honeypot, ...lead } = result.data;
    void honeypot;
    const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, source: "VIP Fit & Fabric Pass" }), signal: AbortSignal.timeout(10000), redirect: "error", cache: "no-store" });
    if (!response.ok) throw new Error("Webhook rejected submission");
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "Your request could not be confirmed. Please try again." }, { status: 502 }); }
}
