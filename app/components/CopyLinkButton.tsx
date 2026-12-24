"use client";

import { useState } from "react";

interface CopyLinkButtonProps {
  variant?: "chip" | "rail";
}

export function CopyLinkButton({ variant = "chip" }: CopyLinkButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      const url = typeof window !== "undefined" ? window.location.href : "";
      if (url && navigator.clipboard) {
        await navigator.clipboard.writeText(url);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (variant === "rail") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={`carbon-halftone bevel-plate flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-[11px] font-bold uppercase tracking-[0.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#f68d1f] ${
          copied
            ? "text-[#ecab37]"
            : "text-white hover:text-[#ecab37]"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] bg-[#ecab37] text-[10px] font-black text-[#21242e]"
          >
            {copied ? "✓" : "↗"}
          </span>
          <span className="truncate">
            {copied ? "URL COPIED!" : "COPY PROFILE URL"}
          </span>
        </span>
        <span
          aria-hidden="true"
          className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[2px] bg-[#f68d1f] text-[10px] font-black text-white"
        >
          ›
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`bevel-chip inline-flex min-h-[26px] cursor-pointer items-center justify-center gap-1 rounded-[2px] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.5px] text-[#21242e] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white ${
        copied
          ? "bg-[#f68d1f] text-white"
          : "bg-[#ecab37] hover:bg-[#e48600]"
      }`}
    >
      <span>{copied ? "COPIED!" : "COPY URL"}</span>
    </button>
  );
}
