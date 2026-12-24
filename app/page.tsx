import Image from "next/image";
import { ConsoleChromeNav } from "./components/ConsoleChromeNav";
import { CopyLinkButton } from "./components/CopyLinkButton";
import { HeroShowcase } from "./components/HeroShowcase";
import { PlayersPoll } from "./components/PlayersPoll";

const railTabs = [
  { label: "PROFILE", href: "#hero" },
  { label: "ABOUT", href: "#about" },
  { label: "FOCUS", href: "#focus" },
  { label: "SYSTEMS", href: "#systems" },
  { label: "POLL", href: "#poll" },
];

const newsRows = [
  {
    code: "GH",
    title: "GitHub — github.com/hangil716",
    summary: "진행 중인 코드와 개인 프로젝트 저장소를 확인할 수 있습니다.",
    href: "https://github.com/hangil716",
    external: true,
  },
  {
    code: "ML",
    title: "My-link Repository — hangil716/My-link",
    summary: "Next.js와 TypeScript로 구축한 개인 프로필 프로젝트 소스 코드입니다.",
    href: "https://github.com/hangil716/My-link",
    external: true,
  },
  {
    code: "01",
    title: "#개발 — 아이디어를 코드로 구현",
    summary: "생각에 머물던 아이디어를 탄탄한 구조와 직관적인 화면으로 옮깁니다.",
    href: "#systems",
  },
  {
    code: "02",
    title: "#문제해결 — 일상의 불편함 개선",
    summary: "작은 비효율을 발견하고 더 나은 사용자 경험(UX)으로 풀어냅니다.",
    href: "#about",
  },
  {
    code: "03",
    title: "#기술기록 — 배움과 인사이트 아카이브",
    summary: "새로운 기술을 직접 만들어 보며 얻은 경험을 꾸준히 정리합니다.",
    href: "#poll",
  },
];

const systemTiles = [
  {
    name: "NEXT.JS 16",
    caption: "APP ROUTER",
    image: "/images/console-systems.jpg",
    alt: "Next.js 16 시스템 회로 배경",
    rating: "N",
  },
  {
    name: "TYPESCRIPT",
    caption: "STRICT TYPE",
    image: "/images/console-hero.jpg",
    alt: "TypeScript 콘솔 하드웨어 배경",
    rating: "T",
  },
  {
    name: "UI / UX",
    caption: "PROBLEM SOLVE",
    image: "/images/console-hero.jpg",
    alt: "UI UX 디자인 배경",
    rating: "U",
  },
  {
    name: "MY-LINK",
    caption: "DEV PROFILE",
    image: "/images/console-systems.jpg",
    alt: "My-link 프로필 모듈 배경",
    rating: "M",
  },
];

export default function Home() {
  return (
    <div className="console-backdrop flex flex-1 flex-col items-center overflow-x-clip px-2 py-2 sm:px-4 sm:py-4">
      {/* Centered Console Chassis (~820px Desktop, Fluid on Mobile) */}
      <div className="flex w-full max-w-[844px] items-stretch">
        {/* Desktop Left Rotated-Tab Rail (tucked behind chrome edge) */}
        <aside
          aria-label="세로 빠른 이동 탭"
          className="hidden w-[24px] shrink-0 flex-col gap-1 pt-[152px] md:flex"
        >
          {railTabs.map((tab) => (
            <a
              key={tab.label}
              href={tab.href}
              className="carbon-halftone flex items-center justify-center border-y border-l border-[#3d4f97] py-3 text-[#9fbee7] transition-colors hover:bg-[#3d4f97] hover:text-[#ecab37]"
            >
              <span className="vertical-rail-text pixel-label text-[9px] leading-none">
                {tab.label}
              </span>
            </a>
          ))}
        </aside>

        {/* Main Periwinkle Metallic Hardware Faceplate */}
        <div className="brushed-periwinkle bevel-plate min-w-0 flex-1 overflow-hidden">
          {/* Masthead + Dual Navigation Bars */}
          <ConsoleChromeNav />

          {/* Mobile Horizontal Quick-Jump Chip Row (< md) */}
          <div className="flex gap-1 overflow-x-auto border-b border-[#3d4f97] bg-[#60619c] px-2.5 py-1.5 md:hidden">
            {railTabs.map((tab) => (
              <a
                key={tab.label}
                href={tab.href}
                className="carbon-halftone pixel-label shrink-0 rounded-[2px] border border-[#3d4f97] px-2.5 py-1 text-[9px] text-[#9fbee7] whitespace-nowrap"
              >
                {tab.label}
              </a>
            ))}
          </div>

          {/* Main Modular Body */}
          <main className="space-y-3 p-2.5 sm:p-3">
            {/* Full-Width Photographic Hero Plate */}
            <HeroShowcase />

            {/* Two-Column Modular Split: ~2/3 Content + ~1/3 Right Action Rail */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              {/* Left 2/3 Content Column */}
              <div className="flex min-w-0 flex-col gap-3 md:col-span-8">
                {/* 1. OFFICIAL PROFILE (About) */}
                <section
                  id="about"
                  aria-labelledby="about-heading"
                  className="bevel-plate rounded-[6px] bg-[#8ba1d4] p-2.5 sm:p-3"
                >
                  {/* Section Label Bar */}
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 bg-[#7a8aba] px-2.5 py-1.5 bevel-plate">
                    <div className="flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="grid grid-cols-2 gap-[2px]"
                      >
                        <span className="h-1 w-1 bg-[#21242e]" />
                        <span className="h-1 w-1 bg-[#21242e]" />
                        <span className="h-1 w-1 bg-[#21242e]" />
                        <span className="h-1 w-1 bg-[#f68d1f]" />
                      </span>
                      <h2
                        id="about-heading"
                        className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#21242e] whitespace-nowrap"
                      >
                        OFFICIAL PROFILE
                      </h2>
                    </div>
                    <span className="text-[11px] font-bold text-[#3d4f97] whitespace-nowrap">
                      소개 · 유한길
                    </span>
                  </div>

                  {/* White Inset Copy Box */}
                  <div className="bevel-inset rounded-[4px] bg-white p-3">
                    <p className="break-keep text-[12px] leading-[1.6] text-[#21242e] sm:text-[13px]">
                      안녕하세요, 개발자 유한길입니다. 일상의 불편함을 코드로 해결하고,
                      더 나은 사용자 경험을 만드는 일에 즐거움을 느낍니다.
                      새로운 기술을 배우고 직접 만들어 보며, 그 과정에서 얻은 인사이트를 꾸준히 기록하고 있습니다.
                    </p>

                    <hr className="my-2.5 border-0 border-t border-dotted border-[#60619c]" />

                    <dl className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      <div className="rounded-[2px] bg-[#dedede] px-2.5 py-1.5 bevel-inset">
                        <dt className="text-[10px] font-bold uppercase tracking-[0.5px] text-[#3d4f97]">
                          FOCUS AREA
                        </dt>
                        <dd className="mt-0.5 break-keep text-[12px] font-bold text-[#21242e]">
                          웹 개발 · 사용자 경험(UX)
                        </dd>
                      </div>
                      <div className="rounded-[2px] bg-[#dedede] px-2.5 py-1.5 bevel-inset">
                        <dt className="text-[10px] font-bold uppercase tracking-[0.5px] text-[#3d4f97]">
                          WORK STYLE
                        </dt>
                        <dd className="mt-0.5 break-keep text-[12px] font-bold text-[#21242e]">
                          직접 만들고 꾸준히 기록하기
                        </dd>
                      </div>
                    </dl>
                  </div>
                </section>

                {/* 2. OFFICIAL NEWS & FOCUS (Platinum News-Row Stack) */}
                <section
                  id="focus"
                  aria-labelledby="focus-heading"
                  className="bevel-plate rounded-[6px] bg-[#8ba1d4] p-2.5 sm:p-3"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 bg-[#7a8aba] px-2.5 py-1.5 bevel-plate">
                    <div className="flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2.5 w-2.5 bg-[#f68d1f] border border-[#21242e]"
                      />
                      <h2
                        id="focus-heading"
                        className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#21242e] whitespace-nowrap"
                      >
                        FOCUS &amp; HEADLINES
                      </h2>
                    </div>
                    <span className="text-[11px] font-bold text-[#3d4f97] whitespace-nowrap">
                      핵심 가치 &amp; 링크
                    </span>
                  </div>

                  <ul className="space-y-1.5">
                    {newsRows.map((row) => (
                      <li key={row.title}>
                        <a
                          href={row.href}
                          target={row.external ? "_blank" : undefined}
                          rel={row.external ? "noopener noreferrer" : undefined}
                          className="bevel-inset group flex min-h-[44px] items-center justify-between gap-2.5 rounded-[4px] bg-[#dedede] px-2.5 py-2 transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#f68d1f]"
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <span className="pixel-label mt-0.5 flex h-5 w-6 shrink-0 items-center justify-center rounded-[2px] bg-[#3d4f97] text-[9px] text-white">
                              {row.code}
                            </span>
                            <div className="min-w-0">
                              <p className="break-keep text-[12px] font-bold leading-[1.35] text-[#3d4f97] group-hover:underline">
                                {row.title}
                              </p>
                              <p className="mt-0.5 break-keep text-[11px] leading-[1.35] text-[#21242e]">
                                {row.summary}
                              </p>
                            </div>
                          </div>
                          {/* Signal-Orange Headline Chevron Chip */}
                          <span
                            aria-hidden="true"
                            className="bevel-chip flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[2px] bg-[#f68d1f] text-[11px] font-black text-white"
                          >
                            ›
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 3. SYSTEM MODULES (2x2 Hardware Grid Tiles) */}
                <section
                  id="systems"
                  aria-labelledby="systems-heading"
                  className="bevel-plate rounded-[6px] bg-[#8ba1d4] p-2.5 sm:p-3"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 bg-[#7a8aba] px-2.5 py-1.5 bevel-plate">
                    <div className="flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-2.5 w-2.5 bg-[#206479] border border-[#21242e]"
                      />
                      <h2
                        id="systems-heading"
                        className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#21242e] whitespace-nowrap"
                      >
                        FEATURED SYSTEMS
                      </h2>
                    </div>
                    <span className="text-[11px] font-bold text-[#3d4f97] whitespace-nowrap">
                      기술 스택
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {systemTiles.map((tile) => (
                      <article
                        key={tile.name}
                        className="bevel-plate overflow-hidden rounded-[4px] bg-[#21242e] p-1"
                      >
                        <div className="relative h-[86px] w-full overflow-hidden rounded-[2px] border border-[#3d4f97] bg-[#206479]">
                          <Image
                            src={tile.image}
                            alt={tile.alt}
                            fill
                            loading="eager"
                            sizes="(max-width: 640px) 100vw, 260px"
                            className="object-cover object-center opacity-85"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#21242e]/85 via-[#21242e]/25 to-transparent"
                          />
                          {/* ESRB-style Rating Square */}
                          <span
                            aria-hidden="true"
                            className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-[2px] border border-[#21242e] bg-white text-[10px] font-black text-[#21242e]"
                          >
                            {tile.rating}
                          </span>
                          <div className="relative z-10 flex h-full flex-col justify-end p-2">
                            <h3 className="box-art-wordmark-sm text-[17px] leading-none">
                              {tile.name}
                            </h3>
                            <p className="pixel-label mt-1 text-[9px] text-[#c0d5e6]">
                              {tile.caption}
                            </p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              </div>

              {/* Right 1/3 Action Rail */}
              <aside
                aria-label="오른쪽 액션 레일"
                className="flex min-w-0 flex-col gap-3 md:col-span-4"
              >
                {/* Carbon Command Buttons */}
                <section
                  id="links"
                  aria-label="빠른 링크 액션"
                  className="space-y-1.5"
                >
                  <a
                    href="https://github.com/hangil716"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="carbon-halftone bevel-plate flex min-h-[40px] w-full items-center justify-between gap-2 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.5px] text-white transition-colors hover:text-[#ecab37]"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] bg-[#ecab37] text-[10px] font-black text-[#21242e]"
                      >
                        ★
                      </span>
                      <span className="truncate">GITHUB PROFILE</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[2px] bg-[#f68d1f] text-[10px] font-black text-white"
                    >
                      ›
                    </span>
                  </a>

                  <a
                    href="https://github.com/hangil716/My-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="carbon-halftone bevel-plate flex min-h-[40px] w-full items-center justify-between gap-2 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.5px] text-white transition-colors hover:text-[#ecab37]"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] bg-[#ecab37] text-[10px] font-black text-[#21242e]"
                      >
                        ▤
                      </span>
                      <span className="truncate">MY-LINK REPO</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[2px] bg-[#f68d1f] text-[10px] font-black text-white"
                    >
                      ›
                    </span>
                  </a>

                  <CopyLinkButton variant="rail" />
                </section>

                {/* Amber-Tabbed Info Box ("What Is — MyLink") */}
                <section
                  aria-labelledby="infobox-heading"
                  className="bevel-plate overflow-hidden rounded-[4px] bg-white"
                >
                  <div className="border-b border-[#3d4f97] bg-[#ecab37] px-2.5 py-1.5">
                    <h2
                      id="infobox-heading"
                      className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#21242e] whitespace-nowrap"
                    >
                      WHAT IS — MYLINK
                    </h2>
                  </div>
                  <div className="p-3">
                    <p className="break-keep text-[12px] leading-[1.5] text-[#21242e]">
                      유한길의 개발 정체성, 핵심 관심사, 그리고 GitHub 프로젝트를
                      콘솔 하드웨어 인터페이스 감성으로 한곳에 모은 개인 프로필 페이지입니다.
                    </p>
                    <hr className="my-2 border-0 border-t border-dotted border-[#60619c]" />
                    <div className="flex flex-wrap gap-1">
                      {["#개발", "#문제해결", "#기술기록"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[2px] bg-[#9fbee7] px-2 py-0.5 text-[10px] font-bold text-[#21242e] whitespace-nowrap"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Player's Poll Module */}
                <PlayersPoll />

                {/* Side Lavender Promo Card */}
                <section
                  aria-label="프로젝트 프로모션 카드"
                  className="bevel-plate overflow-hidden rounded-[4px] bg-[#acace7] p-2.5"
                >
                  <div className="relative h-[88px] w-full overflow-hidden rounded-[2px] border border-[#3d4f97] bg-[#206479]">
                    <Image
                      src="/images/console-systems.jpg"
                      alt="My-link 프로젝트 하드웨어 프로모션 이미지"
                      fill
                      loading="eager"
                      sizes="(max-width: 768px) 100vw, 240px"
                      className="object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#21242e]/45"
                    />
                    <div className="relative z-10 flex h-full flex-col justify-end p-2">
                      <p className="pixel-label text-[9px] text-[#ecab37]">
                        PLAY IT ON WEB
                      </p>
                      <p className="box-art-wordmark-sm text-[18px] leading-none">
                        MY-LINK 2026
                      </p>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between gap-2">
                    <p className="break-keep text-[11px] font-bold leading-[1.35] text-[#21242e]">
                      코드와 기록이 계속 업데이트됩니다.
                    </p>
                    <a
                      href="https://github.com/hangil716/My-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="My-link GitHub 저장소 열기"
                      className="bevel-chip flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#f68d1f] text-[13px] font-black text-white hover:bg-[#e48600]"
                    >
                      ›
                    </a>
                  </div>
                </section>
              </aside>
            </div>
          </main>

          {/* Chamfered Carbon Footer Bar */}
          <footer className="carbon-halftone chamfer-footer mt-1 border-t-2 border-[#3d4f97] px-3 py-3.5 text-[#9fbee7] sm:px-4">
            <div className="flex flex-col items-center justify-between gap-2.5 text-center sm:flex-row sm:text-left">
              <div className="space-y-1">
                <p className="pixel-label text-[10px] text-[#9fbee7]">
                  © 2026 YU HANGIL · MYLINK CONSOLE EDITION
                </p>
                <p className="text-[10px] leading-[1.35] text-[#c0d5e6]">
                  Built with Next.js &amp; TypeScript ·{" "}
                  <a
                    href="https://github.com/hangil716"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#ecab37] underline hover:text-white"
                  >
                    github.com/hangil716
                  </a>
                </p>
              </div>

              {/* Amber ESRB-style Certified Badge */}
              <div className="bevel-chip inline-flex shrink-0 items-center gap-2 rounded-[2px] bg-[#ecab37] px-2.5 py-1 text-[#21242e]">
                <span className="flex h-5 w-5 items-center justify-center rounded-[2px] border border-[#21242e] bg-white text-[10px] font-black">
                  E
                </span>
                <div className="text-left leading-tight">
                  <p className="text-[9px] font-black uppercase tracking-[0.4px]">
                    DEV CERTIFIED
                  </p>
                  <p className="text-[8px] font-bold uppercase">
                    OPEN SOURCE · 2026
                  </p>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
