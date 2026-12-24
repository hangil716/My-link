"use client";

import { useState } from "react";

const pollOptions = [
  { id: "dev", label: "#개발 — 새 아이디어 구현", baseVotes: 46 },
  { id: "solve", label: "#문제해결 — UX 개선", baseVotes: 34 },
  { id: "log", label: "#기술기록 — 인사이트 정리", baseVotes: 20 },
];

export function PlayersPoll() {
  const [selected, setSelected] = useState<string>("dev");
  const [submitted, setSubmitted] = useState(false);

  const totalVotes =
    pollOptions.reduce((sum, opt) => sum + opt.baseVotes, 0) +
    (submitted ? 1 : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="poll"
      aria-labelledby="poll-heading"
      className="bevel-plate rounded-[6px] bg-[#8ba1d4] p-3"
    >
      <div className="mb-2 flex items-center justify-between gap-2 border-b border-[#3d4f97] pb-1.5">
        <div className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 bg-[#3d4f97]"
          />
          <h2
            id="poll-heading"
            className="text-[11px] font-bold uppercase tracking-[0.5px] text-[#21242e] whitespace-nowrap"
          >
            PLAYER&apos;S POLL
          </h2>
        </div>
        <span className="pixel-label text-[10px] text-[#3d4f97] whitespace-nowrap">
          LIVE
        </span>
      </div>

      <p className="mb-2.5 break-keep text-[12px] font-bold leading-[1.4] text-[#21242e]">
        가장 관심 있는 개발 키워드는 무엇인가요?
      </p>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-1.5">
          <fieldset className="space-y-1">
            <legend className="sr-only">개발 키워드 투표</legend>
            {pollOptions.map((option) => (
              <label
                key={option.id}
                className="flex min-h-[36px] cursor-pointer items-center gap-2 rounded-[2px] bg-[#9fbee7]/60 px-2 py-1 text-[12px] leading-[1.35] text-[#21242e] hover:bg-[#c0d5e6]"
              >
                <input
                  type="radio"
                  name="dev-poll"
                  value={option.id}
                  checked={selected === option.id}
                  onChange={() => setSelected(option.id)}
                  className="h-3.5 w-3.5 shrink-0 accent-[#f68d1f]"
                />
                <span className="break-keep">{option.label}</span>
              </label>
            ))}
          </fieldset>

          <div className="flex items-center justify-between gap-2 pt-2">
            <span className="pixel-label text-[10px] text-[#3d4f97]">
              VOTE NOW
            </span>
            <button
              type="submit"
              className="bevel-chip min-h-[32px] cursor-pointer rounded-[2px] bg-[#f68d1f] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.5px] text-white hover:bg-[#e48600] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#21242e]"
            >
              SUBMIT
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-2 rounded-[4px] bg-white/85 p-2.5 bevel-inset">
          {pollOptions.map((option) => {
            const count = option.baseVotes + (selected === option.id ? 1 : 0);
            const pct = Math.round((count / totalVotes) * 100);
            const isPicked = selected === option.id;
            return (
              <div key={option.id} className="space-y-0.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-[#21242e]">
                  <span className="truncate">
                    {isPicked ? "▶ " : ""}
                    {option.label.split(" — ")[0]}
                  </span>
                  <span className="pixel-label shrink-0 text-[10px] text-[#3d4f97]">
                    {pct}%
                  </span>
                </div>
                <div className="h-2 w-full bg-[#dedede] bevel-inset">
                  <div
                    className={`h-full ${isPicked ? "bg-[#f68d1f]" : "bg-[#3d4f97]"}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
          <div className="flex items-center justify-between border-t border-dotted border-[#60619c] pt-1.5">
            <span className="text-[11px] font-bold text-[#3d4f97]">
              투표가 반영되었습니다!
            </span>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="cursor-pointer text-[11px] font-bold uppercase text-[#e60012] underline"
            >
              RESET
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
