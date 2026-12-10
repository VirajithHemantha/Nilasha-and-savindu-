"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, ExternalLink, Link2, MessageSquareText } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { C, F, invitation as inv } from "../data";
import { cleanName, displayName, greeting, inviteLink, inviteMessage, PREFIXES, type Prefix } from "../guest";

const label = "mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.18em]";
const field = { fontFamily: F.body, background: C.bg, border: "1px solid rgba(199, 162, 75, 0.45)", borderRadius: 10, color: C.ink, fontSize: 17 };

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    // fallback for http:// or older browsers
    const ta = Object.assign(document.createElement("textarea"), { value });
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

type Result = { name: string; link: string; message: string };

export default function AdminClient() {
  const [prefix, setPrefix] = useState<Prefix>("Mr.");
  const [name, setName] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const flash = (msg: string) => {
    setToast(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(""), 2000);
  };

  // editing the inputs invalidates the previous link so a stale one can't be copied
  const change = (fn: () => void) => {
    fn();
    setResult(null);
  };

  const generate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cleanName(name)) return setError("Please enter the guest's name.");
    setError("");
    const dn = displayName(prefix, name);
    const link = inviteLink(window.location.origin, dn);
    setResult({ name: dn, link, message: inviteMessage(dn, link) });
  };

  const copy = async (value: string, msg: string) => flash((await copyText(value)) ? msg : "Copy failed — please copy manually");

  return (
    <main className="min-h-screen px-5 py-10 sm:py-16" style={{ background: C.bg, color: C.ink, fontFamily: F.body }}>
      <div className="mx-auto max-w-xl">
        <header className="mb-8 text-center">
          <p className="text-[0.7rem] uppercase tracking-[0.3em]" style={{ fontFamily: F.sans, color: C.gold }}>
            Admin
          </p>
          <h1 className="mt-2" style={{ fontFamily: F.deco, color: C.green, fontSize: "clamp(1.5rem,5vw,2rem)", letterSpacing: "0.05em" }}>
            Invitation Links
          </h1>
          <p className="mt-1" style={{ color: C.muted }}>
            {inv.bride} &amp; {inv.groom} · {inv.dateLong}
          </p>
        </header>

        <form
          onSubmit={generate}
          className="rounded-2xl p-6 sm:p-8"
          style={{ background: C.card, border: "1px solid rgba(199, 162, 75, 0.35)", boxShadow: "0 24px 50px -36px rgba(70,40,30,0.4)" }}
        >
          <div className="grid gap-4 sm:grid-cols-[11rem_1fr]">
            <div>
              <label htmlFor="adm-prefix" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                Prefix
              </label>
              <select
                id="adm-prefix"
                value={prefix}
                onChange={(e) => change(() => setPrefix(e.target.value as Prefix))}
                className="w-full px-3 py-3 focus:outline-none"
                style={field}
              >
                {PREFIXES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="adm-name" className={label} style={{ fontFamily: F.sans, color: C.gold }}>
                Guest name
              </label>
              <input
                id="adm-name"
                type="text"
                maxLength={80}
                placeholder="e.g. Sanjaya"
                value={name}
                onChange={(e) => change(() => setName(e.target.value))}
                className="w-full px-4 py-3 focus:outline-none"
                style={field}
              />
            </div>
          </div>

          {error && (
            <p className="mt-3 text-sm" style={{ color: "#a0453a" }} role="alert">
              {error}
            </p>
          )}

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-transform active:scale-95"
              style={{ fontFamily: F.sans, background: "linear-gradient(135deg,#587261,#3E5341)", color: C.cream }}
            >
              <Link2 className="h-4 w-4" aria-hidden /> Generate Link
            </button>
            <ActionButton disabled={!result} onClick={() => result && copy(result.link, "Link copied!")}>
              <Copy className="h-4 w-4" aria-hidden /> Copy Link Only
            </ActionButton>
            <ActionButton disabled={!result} onClick={() => result && copy(result.message, "Message copied!")}>
              <MessageSquareText className="h-4 w-4" aria-hidden /> Copy Full Message
            </ActionButton>
          </div>
        </form>

        {result && (
          <section className="mt-6 rounded-2xl p-6 sm:p-8" style={{ background: C.card, border: "1px solid rgba(199, 162, 75, 0.35)" }} aria-live="polite">
            <p className={label} style={{ fontFamily: F.sans, color: C.gold }}>
              Greeting
            </p>
            <p className="mb-5" style={{ fontFamily: F.marcellus, color: C.green, fontSize: "1.3rem" }}>
              {greeting(result.name)}
            </p>

            <p className={label} style={{ fontFamily: F.sans, color: C.gold }}>
              Invitation link
            </p>
            <div className="mb-5 flex items-center gap-2 rounded-lg px-3 py-2.5" style={{ background: C.bg, border: "1px dashed rgba(199, 162, 75, 0.6)" }}>
              <code className="min-w-0 flex-1 break-all text-sm" style={{ color: C.greenDark }}>
                {result.link}
              </code>
              <a href={result.link} target="_blank" rel="noopener noreferrer" aria-label="Open invitation in a new tab" className="shrink-0 p-1" style={{ color: C.green }}>
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            </div>

            <p className={label} style={{ fontFamily: F.sans, color: C.gold }}>
              Message preview
            </p>
            <pre className="whitespace-pre-wrap break-words rounded-lg p-4 text-[0.95rem] leading-relaxed" style={{ fontFamily: F.body, background: C.bg, color: C.ink }}>
              {result.message}
            </pre>
          </section>
        )}
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center" aria-live="polite" aria-atomic="true">
        <AnimatePresence>
          {toast && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm shadow-lg"
              style={{ fontFamily: F.sans, background: C.green, color: C.cream }}
            >
              <Check className="h-4 w-4" aria-hidden /> {toast}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

function ActionButton({ disabled, onClick, children }: { disabled: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.16em] transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
      style={{ fontFamily: F.sans, border: `1px solid ${C.green}`, color: C.green, background: "transparent" }}
    >
      {children}
    </button>
  );
}
