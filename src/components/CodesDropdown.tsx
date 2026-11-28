"use client";

import { useState } from "react";
import type { DiscountCode } from "@/content/links";

/** The "Discount codes" button on the home page. Tapping it opens the codes right below it. */
export function CodesDropdown({ codes }: { codes: DiscountCode[] }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(code: string, key: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(key);
      setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
    } catch {
      // Clipboard blocked: the code is still on screen to copy by hand.
    }
  }

  return (
    <div className={`rounded-[1.75rem] border border-gold/60 bg-white/85 shadow-[0_8px_20px_-12px_rgba(90,60,30,0.45)] transition ${open ? "bg-white" : "hover:bg-white"}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="discount-codes"
        className="group flex w-full items-center gap-4 py-2 pr-5 pl-2 text-left"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lavender-light ring-1 ring-gold/50">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-ink" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 12V4h8l10 10-8 8L3 12ZM7.5 7.5h0" />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold uppercase tracking-[0.15em]">Discount codes</span>
          <span className="block text-xs text-muted">Save on some of my favorite brands</span>
        </span>
        <svg viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 fill-none stroke-ink transition ${open ? "rotate-90" : ""}`} strokeWidth={2} aria-hidden="true">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>

      <div id="discount-codes" hidden={!open} className="grid gap-2 border-t border-gold/30 px-3 pt-3 pb-3">
        {codes.length === 0 && <p className="px-2 py-1 text-center text-xs text-muted">New codes coming soon!</p>}
        {codes.map((c) => {
          const key = `${c.brand}-${c.code}`;
          return (
            <div key={key} className="flex items-center gap-3 rounded-2xl bg-lavender-light/50 px-4 py-3">
              <div className="min-w-0 flex-1">
                <a href={c.url} target="_blank" rel="noreferrer" className="block text-sm font-semibold hover:underline">{c.brand}</a>
                <span className="block text-xs text-muted">{c.deal}</span>
              </div>
              <button
                type="button"
                onClick={() => copy(c.code, key)}
                className="group/code relative shrink-0 rounded-full border border-dashed border-mocha px-3 py-1.5 font-mono text-xs font-semibold tracking-wider transition hover:bg-white"
                aria-label={`Copy code ${c.code}`}
              >
                {copied === key ? "Copied!" : c.code}
                {/* Hover/keyboard-focus tooltip. Tailwind's hover only fires on devices with a mouse, so phones never see it. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-[#6f4f93] px-2.5 py-1 font-sans text-[11px] font-semibold tracking-wide text-white opacity-0 shadow-[0_6px_16px_-6px_rgba(111,79,147,0.6)] ring-1 ring-gold/60 transition group-hover/code:translate-y-0 group-hover/code:opacity-100 group-focus-visible/code:translate-y-0 group-focus-visible/code:opacity-100 after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-[#6f4f93] after:content-['']"
                >
                  {copied === key ? "Copied!" : "Click to copy"}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
