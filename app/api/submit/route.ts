import { NextResponse } from "next/server";
import { invitation } from "../../data";

// Forwards RSVPs and wishes to the Google Apps Script web app (see apps-script/Code.gs).
// GOOGLE_SCRIPT_URL (env) overrides the built-in URL if set.
const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyZs81D4MThljFgdl18xxvDVUuFy-2RPeJ1XGaXyAak72bqc_4dcYpsUAxGcrUaTVfe/exec";

const text = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");

function build(body: Record<string, unknown>) {
  const name = text(body.name, 100);
  const invitedAs = text(body.invitedAs, 120);
  if (!name) return null;

  if (body.type === "rsvp") {
    if (typeof body.attending !== "boolean") return null;
    const n = Number(body.guests);
    const guests = body.attending ? Math.min(invitation.maxGuests, Math.max(1, Number.isFinite(n) ? Math.round(n) : 1)) : 0;
    return { type: "rsvp", name, attending: body.attending, guests, invitedAs };
  }
  if (body.type === "wish") {
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 1000) : "";
    if (!message) return null;
    return { type: "wish", name, message, invitedAs };
  }
  return null;
}

export async function POST(req: Request) {
  const url = process.env.GOOGLE_SCRIPT_URL || SCRIPT_URL;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const payload = build(body ?? {});
  if (!payload) return NextResponse.json({ ok: false, error: "Invalid data" }, { status: 400 });

  try {
    // text/plain keeps Apps Script happy; it follows the script's redirect to read the JSON reply
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      cache: "no-store",
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !data?.ok) {
      console.error("Google Sheet rejected submission", res.status, data?.error);
      return NextResponse.json({ ok: false, error: "Could not save" }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Google Sheet request failed", err);
    return NextResponse.json({ ok: false, error: "Could not save" }, { status: 502 });
  }
}
