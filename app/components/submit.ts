export type SheetPayload =
  | { type: "rsvp"; name: string; attending: boolean; guests: number; invitedAs: string }
  | { type: "wish"; name: string; message: string; invitedAs: string };

/** Sends an RSVP or wish to /api/submit, which forwards it to the Google Sheet. */
export async function submitToSheet(payload: SheetPayload): Promise<boolean> {
  try {
    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}
