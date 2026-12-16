import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  // mailto 링크는 새 탭으로 열면 빈 탭이 남으므로 웹 링크만 새 탭으로 엽니다.
  const isWebLink = link.url.startsWith("http");

  return (
    <a
      href={link.url}
      target={isWebLink ? "_blank" : undefined}
      rel={isWebLink ? "noopener noreferrer" : undefined}
      className="flex w-full items-center gap-4 rounded-3xl border border-white/70 bg-white/40 p-4 shadow-[0_8px_28px_-10px_rgba(154,82,40,0.2),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/70 text-[1.375rem]"
      >
        {link.emoji}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-base font-semibold text-stone-800">
          {link.title}
        </span>
        <span className="text-[0.8125rem] text-stone-600">
          {link.description}
        </span>
      </span>
    </a>
  );
}
