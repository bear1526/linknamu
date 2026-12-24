"use client";

import { useEffect, useRef, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type Counts = Record<string, number>;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모두 0회로 보여 줍니다.
  const [counts, setCounts] = useState<Counts>(() =>
    Object.fromEntries(links.map((link) => [link.id, 0])),
  );

  // 서버 값이 도착하기 전에 누른 횟수. 도착한 값에 더해서 화면 숫자가 줄어들지 않게 합니다.
  const pendingClicks = useRef<Counts>({});
  const loaded = useRef(false);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Counts>;
      })
      .then((serverCounts) => {
        if (cancelled) return;
        loaded.current = true;
        setCounts((prev) => {
          const next = { ...prev };
          for (const id of Object.keys(next)) {
            next[id] = (serverCounts[id] ?? 0) + (pendingClicks.current[id] ?? 0);
          }
          return next;
        });
        pendingClicks.current = {};
      })
      .catch((error) => {
        // 불러오기에 실패하면 0회 표시를 그대로 둡니다.
        console.error("클릭 수를 불러오지 못했습니다:", error);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function handleClick(linkId: string) {
    // 화면 숫자는 바로 올리고(낙관적 갱신), 서버에는 기록만 보냅니다.
    setCounts((prev) => ({ ...prev, [linkId]: (prev[linkId] ?? 0) + 1 }));
    if (!loaded.current) {
      pendingClicks.current[linkId] = (pendingClicks.current[linkId] ?? 0) + 1;
    }

    // keepalive: 같은 탭에서 이동(mailto 등)해도 요청이 끊기지 않게 합니다.
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ linkId }),
      keepalive: true,
    }).catch((error) => {
      console.error("클릭 수를 저장하지 못했습니다:", error);
    });
  }

  return (
    <ul className="mt-12 flex w-full flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            clicks={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
