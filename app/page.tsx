export default function Home() {
  const keywords = ["만들기", "배움", "기록"];

  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-6 py-16 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="flex w-full max-w-md flex-col items-center text-center">
        {/* Profile Avatar */}
        <div
          aria-hidden="true"
          className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-zinc-200 bg-white text-2xl font-semibold tracking-tight text-zinc-800 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
        >
          유
        </div>

        {/* Name & Tagline */}
        <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
          유한길
        </h1>
        <p className="mt-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
          만들고, 배우고, 기록하는 사람
        </p>

        {/* Subtle Divider */}
        <div
          aria-hidden="true"
          className="my-7 h-px w-10 bg-zinc-200 dark:bg-zinc-800"
        />

        {/* Bio */}
        <p className="max-w-sm break-keep text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
          안녕하세요, 유한길입니다. 머릿속 작은 아이디어를 직접 구현해보고,
          그 과정에서 배운 것들을 차곡차곡 기록하는 것을 좋아합니다.
          일상에 소소한 편리함과 즐거움을 더하는 일에 관심이 많습니다.
        </p>

        {/* Keywords */}
        <ul
          aria-label="관심 키워드"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {keywords.map((keyword) => (
            <li
              key={keyword}
              className="rounded-full border border-zinc-200 bg-white px-3.5 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              #{keyword}
            </li>
          ))}
        </ul>

        {/* Footer */}
        <footer className="mt-14 text-xs text-zinc-400 dark:text-zinc-600">
          © 2026 유한길
        </footer>
      </main>
    </div>
  );
}
