"use client";

import Image from "next/image";
import { useState } from "react";

type HeroMode = "home" | "systems" | "games";

const heroModes: Record<
  HeroMode,
  {
    tabLabel: string;
    eyebrow: string;
    wordmark: string;
    subline: string;
    tintClass: string;
    overlayGradient: string;
    imageSrc: string;
    imageAlt: string;
    ctaLabel: string;
    ctaHref: string;
    external?: boolean;
  }
> = {
  home: {
    tabLabel: "HOME",
    eyebrow: "DEVELOPER PROFILE // 2026",
    wordmark: "YU HANGIL",
    subline: "아이디어를 코드로 구현하는 개발자, 유한길",
    tintClass: "bg-[#acace7]",
    overlayGradient:
      "from-[#21242e]/80 via-[#3d4f97]/45 to-[#acace7]/25",
    imageSrc: "/images/console-hero.jpg",
    imageAlt: "라벤더 페리윙클 톤의 2001 콘솔 하드웨어 배경",
    ctaLabel: "GitHub 바로가기",
    ctaHref: "https://github.com/hangil716",
    external: true,
  },
  systems: {
    tabLabel: "SYSTEMS",
    eyebrow: "HARDWARE & STACK // CIRCUIT FIELD",
    wordmark: "NEXT.JS + TS",
    subline: "일상의 불편함을 코드와 더 나은 UX로 해결합니다",
    tintClass: "bg-[#206479]",
    overlayGradient:
      "from-[#102d38]/85 via-[#206479]/50 to-[#206479]/20",
    imageSrc: "/images/console-systems.jpg",
    imageAlt: "시안 틸 회로판 패턴의 콘솔 하드웨어 시스템 배경",
    ctaLabel: "핵심 가치 보기",
    ctaHref: "#focus",
  },
  games: {
    tabLabel: "PROJECTS",
    eyebrow: "FEATURED BUILD // MY-LINK",
    wordmark: "MY-LINK 2026",
    subline: "새로운 기술을 직접 만들고 꾸준히 기록하는 아카이브",
    tintClass: "bg-[#a7282b]",
    overlayGradient:
      "from-[#3a0d0f]/85 via-[#a7282b]/65 to-[#a7282b]/35",
    imageSrc: "/images/console-hero.jpg",
    imageAlt: "레드 아케이드 틴트의 프로젝트 히어로 배경",
    ctaLabel: "My-link 저장소 열기",
    ctaHref: "https://github.com/hangil716/My-link",
    external: true,
  },
};

export function HeroShowcase() {
  const [mode, setMode] = useState<HeroMode>("home");
  const current = heroModes[mode];

  return (
    <section id="hero" aria-label="대표 프로필 히어로" className="w-full">
      {/* Mode Cartridge Tabs (Home Lavender -> Systems Teal -> Games Red) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5">
        <div
          role="tablist"
          aria-label="히어로 모드 전환"
          className="flex items-center gap-1"
        >
          {(Object.keys(heroModes) as HeroMode[]).map((key) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(key)}
                className={`cursor-pointer px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.5px] whitespace-nowrap transition-colors ${
                  active
                    ? "bevel-chip rounded-t-[4px] bg-[#ecab37] text-[#21242e]"
                    : "border border-[#3d4f97] bg-[#60619c] text-[#c0d5e6] hover:bg-[#8ba1d4] hover:text-[#21242e]"
                }`}
              >
                {heroModes[key].tabLabel}
              </button>
            );
          })}
        </div>
        <span className="pixel-label hidden text-[10px] text-[#21242e] sm:inline">
          CONSOLE CHASSIS v2001
        </span>
      </div>

      {/* Beveled Chamfered Photographic Hero Field */}
      <div
        className={`chamfer-box bevel-plate relative overflow-hidden ${current.tintClass}`}
      >
        <div className="relative min-h-[210px] w-full sm:min-h-[240px]">
          <Image
            src={current.imageSrc}
            alt={current.imageAlt}
            fill
            priority
            sizes="(max-width: 840px) 100vw, 820px"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-gradient-to-r ${current.overlayGradient}`}
          />

          {/* Hero Foreground Content */}
          <div className="relative z-10 flex min-h-[210px] flex-col justify-between gap-4 p-4 sm:min-h-[240px] sm:flex-row sm:items-end sm:p-5">
            <div className="max-w-lg">
              <p className="inline-block rounded-[2px] bg-[#21242e]/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.5px] text-[#ecab37]">
                {current.eyebrow}
              </p>

              <h1 className="box-art-wordmark mt-2 text-[32px] leading-none tracking-normal sm:text-[44px]">
                {current.wordmark}
              </h1>

              <p className="mt-2.5 break-keep text-[14px] font-bold leading-[1.35] text-white drop-shadow-[1px_1px_0_#21242e] sm:text-[15px]">
                {current.subline}
              </p>

              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                <a
                  href={current.ctaHref}
                  target={current.external ? "_blank" : undefined}
                  rel={current.external ? "noopener noreferrer" : undefined}
                  className="group inline-flex min-h-[38px] items-center gap-2 rounded-[2px] border border-white/40 bg-[#21242e]/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.5px] text-white transition-colors hover:bg-[#21242e]"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#f68d1f] text-[12px] font-black text-white bevel-chip"
                  >
                    ›
                  </span>
                  <span className="whitespace-nowrap">{current.ctaLabel}</span>
                </a>

                <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#ecab37] px-2 py-1 text-[10px] font-bold uppercase tracking-[0.5px] text-[#21242e] bevel-chip whitespace-nowrap">
                  유한길 · DEV
                </span>
              </div>
            </div>

            {/* Hero Mini Portrait Frame */}
            <div className="hidden shrink-0 sm:block">
              <div className="bevel-plate relative h-[112px] w-[112px] overflow-hidden rounded-[4px] bg-[#acace7] p-1">
                <div className="relative h-full w-full overflow-hidden rounded-[2px] border border-[#3d4f97]">
                  <Image
                    src="/images/console-mascot.jpg"
                    alt="개발자 유한길 프로필 렌더"
                    fill
                    priority
                    sizes="112px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
