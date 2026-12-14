import type { LinkItem } from "@/data/profile";

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full flex-col items-center rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:translate-y-0"
    >
      <span className="text-base font-semibold text-zinc-900">{link.title}</span>
      <span className="mt-0.5 text-xs text-zinc-500">{link.description}</span>
    </a>
  );
}
