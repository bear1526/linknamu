import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
  clicks: number;
  onClick?: () => void;
};

export default function LinkCard({ link, clicks, onClick }: LinkCardProps) {
  // mailto 링크는 새 탭으로 열면 빈 탭이 남으므로 웹 링크만 새 탭으로 엽니다.
  const isWebLink = link.url.startsWith("http");

  return (
    <a
      href={link.url}
      target={isWebLink ? "_blank" : undefined}
      rel={isWebLink ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className="flex w-full items-center gap-4 rounded-3xl border border-white/70 bg-white/40 p-4 shadow-[0_8px_28px_-10px_rgba(38,88,138,0.2),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/70 text-[1.375rem]"
      >
        {link.emoji}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-base font-semibold text-slate-800">
          {link.title}
        </span>
        <span className="text-[0.8125rem] text-slate-600">
          {link.description}
        </span>
      </span>
      <span className="ml-auto shrink-0 pl-2 text-xs tabular-nums text-slate-500">
        {clicks.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
