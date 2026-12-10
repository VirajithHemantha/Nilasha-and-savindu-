"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { C, F, invitation as inv } from "../data";
import { submitToSheet } from "./submit";
import { SectionTitle } from "./ui";

const label = "text-[0.68rem] uppercase tracking-[0.18em]";
const border = "1px solid rgba(199, 162, 75, 0.45)";
const MAX = 1000;

// Wishes are sent privately to the couple's Google Sheet — they are never shown on the invitation.
export default function Wishes({ guest }: { guest?: string }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!name.trim() || !message.trim()) return setError("Please add your name and a message.");
    setError("");
    setSending(true);
    const ok = await submitToSheet({ type: "wish", name: name.trim(), message: message.trim(), invitedAs: guest ?? "" });
    setSending(false);
    if (ok) setSent(true);
    else setError("Sorry, we couldn't send your wishes. Please try again.");
  };

  const field = { fontFamily: F.body, background: C.bg, border, borderRadius: 10, color: C.ink };

  return (
    <section id="wishes" className="mx-auto max-w-6xl px-6 py-16 sm:px-7 sm:py-24">
      <SectionTitle eyebrow="Leave a note" first="SEND YOUR" accent="WISHES" />
      <p className="mx-auto -mt-6 mb-10 max-w-[46ch] text-center sm:-mt-10" style={{ color: C.muted }}>
        Share a blessing or a few kind words for {inv.bride} &amp; {inv.groom}. Your message goes straight to the couple.
      </p>
      <form
        onSubmit={submit}
        className="mx-auto max-w-xl rounded-[90px_90px_20px_20px] px-6 pb-10 pt-16 sm:px-12 sm:pt-20"
        style={{ background: C.card, border: "1px solid rgba(199, 162, 75, 0.35)", boxShadow: "0 30px 60px -40px rgba(70,40,30,0.4)" }}
      >
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-3 py-6 text-center">
              <Heart className="h-9 w-9 fill-current" style={{ color: C.gold }} aria-hidden />
              <p style={{ fontFamily: F.script, color: C.green, fontSize: "2.2rem", lineHeight: 1 }}>Thank you{name ? `, ${name.trim().split(" ")[0]}` : ""}</p>
              <p style={{ color: C.muted }}>Your wishes have been sent to {inv.bride} &amp; {inv.groom}.</p>
            </motion.div>
          ) : (
            <motion.div key="form" exit={{ opacity: 0 }}>
              <div className="mb-5 flex flex-col gap-1.5">
                <label htmlFor="lv-wish-name" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                  Your name
                </label>
                <input
                  id="lv-wish-name"
                  type="text"
                  required
                  maxLength={100}
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 focus:outline-none"
                  style={field}
                />
              </div>
              <div className="mb-5 flex flex-col gap-1.5">
                <label htmlFor="lv-wish-msg" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                  Your wishes
                </label>
                <textarea
                  id="lv-wish-msg"
                  required
                  rows={5}
                  maxLength={MAX}
                  placeholder="Write your wishes for the couple…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full resize-y px-4 py-3 focus:outline-none"
                  style={field}
                />
                <span className="self-end text-xs" style={{ color: C.muted }}>
                  {message.length}/{MAX}
                </span>
              </div>

              {error && (
                <p className="mb-4 text-center text-sm" style={{ color: "#a0453a" }} role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-[0.8rem] font-semibold uppercase tracking-[0.22em] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 disabled:cursor-wait disabled:opacity-70"
                style={{ fontFamily: F.sans, background: "linear-gradient(135deg,#587261,#3E5341)", color: C.cream, boxShadow: "0 14px 30px -12px rgba(47,65,55,0.55)" }}
              >
                {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Send className="h-3.5 w-3.5" aria-hidden />}
                {sending ? "Sending…" : "Send wishes"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </section>
  );
}
