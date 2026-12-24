"use client";

import Image from "next/image";
import { useState } from "react";
import { CopyLinkButton } from "./CopyLinkButton";

const primaryNav = [
  { label: "PROFILE", href: "#hero" },
  { label: "ABOUT", href: "#about" },
  { label: "FOCUS", href: "#focus" },
  { label: "SYSTEMS", href: "#systems" },
  { label: "POLL", href: "#poll" },
];

const subNavItems = [
  { label: "#개발", href: "#focus" },
  { label: "#문제해결", href: "#focus" },
  { label: "#기술기록", href: "#focus" },
  { label: "GITHUB", href: "https://github.com/hangil716", external: true },
  { label: "MY-LINK", href: "https://github.com/hangil716/My-link", external: true },
];

export function ConsoleChromeNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [searchMessage, setSearchMessage] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim().toLowerCase();

    if (category === "links" || q.includes("git") || q.includes("링크") || q.includes("repo")) {
      document.getElementById("links")?.scrollIntoView({ behavior: "smooth" });
      setSearchMessage("주요 링크 영역으로 이동했습니다.");
      return;
    }
    if (category === "focus" || q.includes("개발") || q.includes("문제") || q.includes("기록")) {
      document.getElementById("focus")?.scrollIntoView({ behavior: "smooth" });
      setSearchMessage("핵심 키워드 영역으로 이동했습니다.");
      return;
    }
    if (category === "systems" || q.includes("next") || q.includes("ts") || q.includes("type")) {
      document.getElementById("systems")?.scrollIntoView({ behavior: "smooth" });
      setSearchMessage("기술 모듈 영역으로 이동했습니다.");
      return;
    }
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    setSearchMessage(q ? `"${query.trim()}" 관련 소개 영역을 표시합니다.` : "프로필 소개 영역으로 이동했습니다.");
  };

  return (
    <header className="w-full">
      {/* Masthead Row: Mascot + Speech Bubble (left) & Search Module (right) */}
      <div className="flex flex-col gap-2.5 px-2 pb-2 pt-2 sm:flex-row sm:items-end sm:justify-between sm:px-3">
        {/* Mascot Cutout + Welcome Bubble */}
        <div className="flex items-center gap-2.5">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[6px] border-2 border-[#3d4f97] bg-[#acace7] bevel-plate">
            <Image
              src="/images/console-mascot.jpg"
              alt="유한길 Y2K 콘솔 마스코트 아바타"
              fill
              priority
              sizes="56px"
              className="object-cover object-top"
            />
          </div>
          <div className="relative rounded-[10px] border border-[#3d4f97] bg-white px-3 py-1.5 text-[#21242e] bevel-plate">
            <span
              aria-hidden="true"
              className="absolute -left-[6px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-b border-l border-[#3d4f97] bg-white"
            />
            <p className="pixel-label text-[10px] leading-[1.3] text-[#3d4f97]">
              WELCOME TO MYLINK!
            </p>
            <p className="break-keep text-[11px] font-bold leading-[1.3] text-[#21242e]">
              개발자 유한길의 콘솔 프로필
            </p>
          </div>
        </div>

        {/* Masthead Search Module */}
        <div className="flex flex-col items-stretch sm:items-end">
          <form
            onSubmit={handleSearch}
            className="flex flex-wrap items-center gap-1.5"
            aria-label="프로필 빠른 이동 검색"
          >
            <label htmlFor="console-search" className="sr-only">
              검색어 입력
            </label>
            <input
              id="console-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search MyLink..."
              className="h-[26px] min-w-0 flex-1 rounded-[2px] border border-[#3d4f97] bg-white px-2 text-[12px] text-[#21242e] placeholder:text-[#60619c] focus:outline-2 focus:outline-[#f68d1f] sm:w-36 sm:flex-none"
            />
            <label htmlFor="console-category" className="sr-only">
              카테고리 선택
            </label>
            <select
              id="console-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-[26px] rounded-[2px] border border-[#21242e] bg-white px-1.5 text-[11px] font-bold text-[#21242e]"
            >
              <option value="all">All</option>
              <option value="focus">Focus</option>
              <option value="links">Links</option>
              <option value="systems">Systems</option>
            </select>
            <button
              type="submit"
              className="bevel-chip h-[26px] cursor-pointer rounded-[2px] bg-[#ecab37] px-2.5 text-[11px] font-bold uppercase tracking-[0.5px] text-[#21242e] hover:bg-[#e48600]"
            >
              GO
            </button>
          </form>
          {searchMessage && (
            <p className="mt-1 text-[10px] font-bold text-[#ffffff] drop-shadow-[1px_1px_0_#21242e]">
              {searchMessage}
            </p>
          )}
        </div>
      </div>

      {/* Primary Carbon Navigation Bar */}
      <nav
        aria-label="주요 내비게이션"
        className="carbon-halftone border-t border-white/25 border-b-2 border-[#3d4f97] px-2.5 py-2 sm:px-3"
      >
        <div className="flex items-center justify-between gap-2">
          {/* Nintendo-style White Racetrack Logo Pill */}
          <a
            href="#hero"
            className="inline-flex shrink-0 items-center rounded-full border-2 border-[#e60012] bg-white px-3 py-0.5 text-[12px] font-black tracking-[0.8px] text-[#e60012] uppercase"
          >
            MYLINK
          </a>

          {/* Desktop Primary Nav Gold Words */}
          <ul className="hidden items-center gap-4 md:flex">
            {primaryNav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-[13px] font-bold uppercase tracking-[0.5px] text-[#e48600] whitespace-nowrap transition-colors hover:text-[#ecab37]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Utility Chips + Mobile Menu Disclosure */}
          <div className="flex items-center gap-1.5">
            <a
              href="https://github.com/hangil716"
              target="_blank"
              rel="noopener noreferrer"
              className="bevel-chip hidden min-h-[26px] items-center rounded-[2px] bg-[#ecab37] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.5px] text-[#21242e] whitespace-nowrap hover:bg-[#e48600] sm:inline-flex"
            >
              GITHUB
            </a>
            <CopyLinkButton variant="chip" />

            {/* Mobile Disclosure Toggle (< md) */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-console-menu"
              className="bevel-chip inline-flex min-h-[28px] cursor-pointer items-center gap-1 rounded-[2px] bg-[#f68d1f] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.5px] text-white md:hidden"
            >
              <span>{menuOpen ? "CLOSE" : "MENU"}</span>
              <span aria-hidden="true">{menuOpen ? "▴" : "▾"}</span>
            </button>
          </div>
        </div>

        {/* Collapsible Mobile Menu Drawer */}
        {menuOpen && (
          <div
            id="mobile-console-menu"
            className="mt-2 border-t border-dotted border-[#60619c] pt-2 md:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {primaryNav.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[38px] items-center justify-between rounded-[2px] border border-[#3d4f97] bg-[#2c3140] px-3 text-[12px] font-bold uppercase tracking-[0.5px] text-[#e48600]"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className="flex h-4 w-4 items-center justify-center rounded-[2px] bg-[#f68d1f] text-[10px] text-white"
                    >
                      ›
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-dotted border-[#60619c] pt-2">
              {subNavItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-[2px] bg-[#9fbee7] px-2 py-1 text-[11px] font-bold uppercase tracking-[0.5px] text-[#21242e] whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Secondary Pale-Sky Subnav Strip (Desktop md+) */}
      <div className="hidden border-b-2 border-[#3d4f97] bg-[#9fbee7] px-3 py-1 md:block">
        <ul className="flex flex-wrap items-center justify-center gap-y-1 text-[11px] font-bold uppercase tracking-[0.5px] text-[#21242e]">
          {subNavItems.map((item, idx) => (
            <li key={item.label} className="flex items-center">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-2.5 text-[#3d4f97]"
                >
                  |
                </span>
              )}
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="whitespace-nowrap hover:text-[#3d4f97] hover:underline"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
