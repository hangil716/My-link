import Image from "next/image";
import { CopyLinkButton } from "./components/CopyLinkButton";

const keywords = ["개발", "문제해결", "기술기록"];

const focusItems = [
  {
    tag: "개발",
    title: "아이디어를 코드로",
    description: "생각에 머물던 아이디어를 깔끔한 구조와 직관적인 화면으로 구현합니다.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    tag: "문제해결",
    title: "일상의 불편함 개선",
    description: "작은 비효율을 지나치지 않고 더 나은 사용자 경험으로 풀어냅니다.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </svg>
    ),
  },
  {
    tag: "기술기록",
    title: "배움의 아카이브",
    description: "새로운 기술을 직접 만들어 보며 얻은 인사이트를 꾸준히 기록합니다.",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path d="M12 20h9" />
        <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
      </svg>
    ),
  },
];

const links = [
  {
    title: "GitHub",
    subtitle: "github.com/hangil716",
    href: "https://github.com/hangil716",
    badge: "Code",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    ),
  },
  {
    title: "My-link 저장소",
    subtitle: "Next.js · TypeScript 저장소",
    href: "https://github.com/hangil716/My-link",
    badge: "Repo",
    icon: (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <div className="relative flex flex-1 flex-col overflow-x-clip bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50/70 via-stone-50 to-stone-50 text-zinc-900 dark:from-indigo-950/30 dark:via-zinc-950 dark:to-zinc-950 dark:text-zinc-100">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        {/* Hero Profile Card */}
        <section
          aria-label="프로필 요약"
          className="animate-fade-up overflow-hidden rounded-3xl border border-stone-200/80 bg-white/90 shadow-sm backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/80"
        >
          {/* Cover Banner */}
          <div className="relative h-36 w-full overflow-hidden bg-stone-200 sm:h-48 md:h-56 dark:bg-zinc-800">
            <Image
              src="/images/cover-banner.jpg"
              alt="차분한 유리와 곡선 형태의 미니멀 커버 배너"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/5 dark:from-zinc-950/70 dark:via-zinc-950/15 dark:to-transparent"
            />
            <div className="absolute right-4 top-4 sm:right-6 sm:top-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-white/75 px-3 py-1 text-[11px] font-medium tracking-wide text-zinc-700 shadow-xs backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/70 dark:text-zinc-200">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                MYLINK
              </span>
            </div>
          </div>

          {/* Profile Header Body */}
          <div className="px-5 pb-6 sm:px-8 sm:pb-8">
            <div className="flex flex-col items-center text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
              {/* Avatar + Name */}
              <div className="flex flex-col items-center sm:flex-row sm:items-end sm:gap-5">
                <div className="relative -mt-12 h-24 w-24 shrink-0 sm:-mt-16 sm:h-28 sm:w-28 md:h-32 md:w-32">
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-stone-100 shadow-md ring-4 ring-white dark:bg-zinc-800 dark:ring-zinc-900">
                    <Image
                      src="/images/profile-avatar.jpg"
                      alt="개발자 유한길 프로필 이미지"
                      fill
                      priority
                      sizes="(max-width: 640px) 96px, 128px"
                      className="object-cover object-top"
                    />
                  </div>
                  <span
                    title="활동 중"
                    className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-white sm:bottom-1.5 sm:right-1.5 dark:ring-zinc-900"
                  >
                    <span className="sr-only">활동 중</span>
                  </span>
                </div>

                <div className="mt-4 sm:mt-0 sm:pb-1">
                  <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                    <h1 className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
                      유한길
                    </h1>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 ring-1 ring-emerald-200/80 dark:bg-emerald-500/10 dark:text-emerald-300 dark:ring-emerald-500/20">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Building
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-zinc-500 sm:text-base dark:text-zinc-400">
                    아이디어를 코드로 구현하는 개발자
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-0 sm:pb-1">
                <a
                  href="https://github.com/hangil716"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-xs font-medium text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:text-sm dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <CopyLinkButton variant="pill" />
              </div>
            </div>

            {/* Keywords */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 border-t border-stone-100 pt-5 sm:justify-start dark:border-zinc-800/80">
              <span className="mr-1 text-xs font-medium text-zinc-400 dark:text-zinc-500">
                Keywords
              </span>
              <ul
                aria-label="관심 키워드"
                className="flex flex-wrap items-center justify-center gap-2 sm:justify-start"
              >
                {keywords.map((keyword) => (
                  <li
                    key={keyword}
                    className="rounded-full border border-stone-200/90 bg-stone-50 px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50/60 hover:text-indigo-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:border-indigo-500/30 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
                  >
                    #{keyword}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Responsive Bento Grid */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-12">
          {/* Left Column: About + Focus Pillars */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-7">
            {/* About Card */}
            <section
              aria-labelledby="about-heading"
              className="animate-fade-up rounded-3xl border border-stone-200/80 bg-white/90 p-6 shadow-xs backdrop-blur-md sm:p-7 dark:border-zinc-800/80 dark:bg-zinc-900/80"
              style={{ animationDelay: "80ms" }}
            >
              <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                About
              </p>
              <h2
                id="about-heading"
                className="mt-1 text-lg font-bold tracking-tight text-zinc-950 sm:text-xl dark:text-zinc-50"
              >
                소개
              </h2>
              <p className="mt-4 break-keep text-sm leading-7 text-zinc-600 sm:text-[15px] sm:leading-8 dark:text-zinc-300">
                안녕하세요, 개발자 유한길입니다. 일상의 불편함을 코드로 해결하고,
                더 나은 사용자 경험을 만드는 일에 즐거움을 느낍니다.
                새로운 기술을 배우고 직접 만들어 보며, 그 과정에서 얻은 인사이트를 꾸준히 기록하고 있습니다.
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-stone-100 pt-5 sm:grid-cols-2 dark:border-zinc-800/80">
                <div className="rounded-2xl bg-stone-50/90 px-4 py-3 dark:bg-zinc-950/60">
                  <dt className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                    관심 영역
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    웹 개발 · 사용자 경험(UX)
                  </dd>
                </div>
                <div className="rounded-2xl bg-stone-50/90 px-4 py-3 dark:bg-zinc-950/60">
                  <dt className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                    일하는 방식
                  </dt>
                  <dd className="mt-0.5 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    직접 만들고 꾸준히 기록하기
                  </dd>
                </div>
              </dl>
            </section>

            {/* Core Focus Pillars */}
            <section
              aria-labelledby="focus-heading"
              className="animate-fade-up rounded-3xl border border-stone-200/80 bg-white/90 p-6 shadow-xs backdrop-blur-md sm:p-7 dark:border-zinc-800/80 dark:bg-zinc-900/80"
              style={{ animationDelay: "160ms" }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                    Focus
                  </p>
                  <h2
                    id="focus-heading"
                    className="mt-1 text-lg font-bold tracking-tight text-zinc-950 sm:text-xl dark:text-zinc-50"
                  >
                    중요하게 생각하는 것들
                  </h2>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {focusItems.map((item) => (
                  <article
                    key={item.tag}
                    className="group flex flex-col rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200/90 hover:bg-white hover:shadow-xs dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-indigo-500/30 dark:hover:bg-zinc-900"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-zinc-700 shadow-xs ring-1 ring-stone-200/80 transition-colors group-hover:text-indigo-600 dark:bg-zinc-800 dark:text-zinc-200 dark:ring-zinc-700 dark:group-hover:text-indigo-400">
                        {item.icon}
                      </span>
                      <span className="font-mono text-[11px] font-medium text-zinc-400 dark:text-zinc-500">
                        #{item.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 break-keep text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Links + Workspace Visual Card */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:col-span-5">
            {/* Links Card */}
            <section
              aria-labelledby="links-heading"
              className="animate-fade-up rounded-3xl border border-stone-200/80 bg-white/90 p-6 shadow-xs backdrop-blur-md sm:p-7 dark:border-zinc-800/80 dark:bg-zinc-900/80"
              style={{ animationDelay: "120ms" }}
            >
              <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                My Links
              </p>
              <h2
                id="links-heading"
                className="mt-1 text-lg font-bold tracking-tight text-zinc-950 sm:text-xl dark:text-zinc-50"
              >
                주요 링크
              </h2>

              <div className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-stone-200/80 bg-stone-50/80 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/80 hover:bg-white hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-indigo-500/40 dark:hover:bg-zinc-900"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-zinc-800 shadow-xs ring-1 ring-stone-200/80 transition-colors group-hover:text-indigo-600 dark:bg-zinc-800 dark:text-zinc-100 dark:ring-zinc-700 dark:group-hover:text-indigo-400">
                        {link.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {link.title}
                        </p>
                        <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {link.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="flex shrink-0 items-center gap-1 text-zinc-400 transition-colors group-hover:text-indigo-600 dark:text-zinc-500 dark:group-hover:text-indigo-400">
                      <span className="hidden rounded-full border border-stone-200 bg-white px-2 py-0.5 text-[10px] font-medium text-zinc-500 sm:inline-block dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
                        {link.badge}
                      </span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </span>
                  </a>
                ))}

                <CopyLinkButton variant="card" />
              </div>
            </section>

            {/* Visual Workspace Showcase Card */}
            <section
              aria-label="작업 공간 무드"
              className="animate-fade-up group overflow-hidden rounded-3xl border border-stone-200/80 bg-white/90 shadow-xs backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-900/80"
              style={{ animationDelay: "200ms" }}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 dark:bg-zinc-800">
                <Image
                  src="/images/workspace-card.jpg"
                  alt="노트북, 커피, 노트가 놓인 따뜻한 햇살의 개발자 데스크"
                  fill
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent"
                />
                <span className="absolute bottom-3 left-4 rounded-full bg-black/45 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-white/90 backdrop-blur-sm">
                  WORKSPACE
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-sm font-bold tracking-tight text-zinc-950 sm:text-base dark:text-zinc-50">
                  작은 아이디어를 코드로 옮기는 시간
                </h3>
                <p className="mt-1.5 break-keep text-xs leading-relaxed text-zinc-500 sm:text-sm dark:text-zinc-400">
                  새로운 도구를 탐구하고 직접 구현하며, 배운 것들을 차곡차곡 기록해 나갑니다.
                </p>
              </div>
            </section>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-stone-200/80 pt-6 text-xs text-zinc-400 sm:mt-12 sm:flex-row dark:border-zinc-800/80 dark:text-zinc-500">
          <p>© 2026 유한길. All rights reserved.</p>
          <p className="font-mono text-[11px]">MyLink · Next.js &amp; TypeScript</p>
        </footer>
      </main>
    </div>
  );
}
