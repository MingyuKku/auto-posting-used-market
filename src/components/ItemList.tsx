"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getPhotoUrls, listItems } from "@/lib/data";
import { PLATFORM_NAMES, SOLD_PLACE_NAMES, formatPrice } from "@/lib/labels";
import { supabase } from "@/lib/supabase";
import { livePlatforms, pendingTakedowns } from "@/lib/takedown";
import { PLATFORMS, type Item } from "@/lib/types";
import { BottomBar, ErrorText, Header, Loading, Tabs, errorMessage, primaryClass } from "./ui";

export function ItemList() {
  const [items, setItems] = useState<Item[]>();
  const [urls, setUrls] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [tab, setTab] = useState<Item["status"]>("selling");

  useEffect(() => {
    let alive = true;
    listItems()
      .then(async (next) => {
        const nextUrls = await getPhotoUrls(next.flatMap((item) => item.photos.slice(0, 1)));
        if (!alive) return;
        setUrls(nextUrls);
        setItems(next);
      })
      .catch((e) => alive && setError(errorMessage(e)));
    return () => {
      alive = false;
    };
  }, []);

  const shown = items?.filter((item) => item.status === tab) ?? [];
  const takedowns = items?.filter((item) => pendingTakedowns(item).length) ?? [];
  const count = (status: Item["status"]) => items?.filter((i) => i.status === status).length ?? 0;

  return (
    <>
      <Header title="내 판매글" back={false} />
      <main className="flex flex-col gap-3 px-5 pt-2 pb-4">
        <Tabs
          tabs={[
            { id: "selling", label: `판매중 ${count("selling")}` },
            { id: "sold", label: `팔림 ${count("sold")}` },
          ]}
          active={tab}
          onChange={setTab}
        />
        <ErrorText>{error}</ErrorText>

        {takedowns.map((item) => (
          <Link
            key={item.id}
            href={`/items/${item.id}/sold`}
            className="flex flex-col gap-1 rounded-2xl bg-warn p-4 text-warn-ink"
          >
            <span className="text-[15px] font-bold">내려야 할 글이 있어요</span>
            <span className="text-sm leading-5">
              {item.title || "제목 없음"}:{" "}
              {pendingTakedowns(item)
                .map((p) => PLATFORM_NAMES[p])
                .join(", ")}{" "}
              글을 내려 주세요.
            </span>
          </Link>
        ))}

        {!items && !error && <Loading />}
        {items && !shown.length && (
          <p className="py-10 text-center text-sm text-muted">
            {tab === "selling" ? "판매중인 글이 없어요." : "팔린 글이 없어요."}
          </p>
        )}
        {shown.map((item) => (
          <ItemCard key={item.id} item={item} url={urls[item.photos[0]?.path]} />
        ))}
      </main>
      <BottomBar>
        <Link href="/items/new" className={primaryClass}>
          새 글 쓰기
        </Link>
        <button
          type="button"
          onClick={() => supabase().auth.signOut()}
          className="min-h-11 text-sm text-muted"
        >
          로그아웃
        </button>
      </BottomBar>
    </>
  );
}

function ItemCard({ item, url }: { item: Item; url?: string }) {
  const href = item.status === "sold" ? `/items/${item.id}/sold` : `/items/${item.id}`;

  return (
    <Link href={href} className="flex gap-3.5 rounded-2xl bg-white p-3.5">
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element -- 비공개 사진의 임시 주소
        <img src={url} alt="" loading="lazy" className="size-19 flex-none rounded-xl object-cover" />
      ) : (
        <span className="flex size-19 flex-none items-center justify-center rounded-xl bg-track text-xs text-muted">
          사진 없음
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="truncate font-semibold">{item.title || "제목 없음"}</span>
        <span className="text-[17px] font-bold">{formatPrice(item.price)}</span>
        <span className="mt-1 flex flex-wrap gap-1.5 text-[13px] font-semibold">
          <ItemBadges item={item} />
        </span>
      </span>
    </Link>
  );
}

function ItemBadges({ item }: { item: Item }) {
  const pending = pendingTakedowns(item);

  if (item.status === "sold") {
    return (
      <>
        <Badge tone="ok">{SOLD_PLACE_NAMES[item.sold_place!]}에서 팔림</Badge>
        {pending.map((p) => (
          <Badge key={p} tone="warn">
            {PLATFORM_NAMES[p]} 내리기 남음
          </Badge>
        ))}
      </>
    );
  }

  const live = livePlatforms(item);
  const platforms = PLATFORMS.filter((p) => item.platforms.includes(p) || live.includes(p));
  if (!platforms.length) return <Badge tone="none">올릴 곳 없음</Badge>;
  return platforms.map((p) =>
    live.includes(p) ? (
      <Badge key={p} tone="live">
        {PLATFORM_NAMES[p]} ✓
      </Badge>
    ) : (
      <Badge key={p} tone="none">
        {PLATFORM_NAMES[p]} 안 올림
      </Badge>
    ),
  );
}

const TONES = {
  live: "bg-accent-soft text-accent-strong",
  none: "border border-dashed border-muted/60 text-muted",
  ok: "bg-ok text-ok-ink",
  warn: "bg-warn text-warn-ink",
};

function Badge({ tone, children }: { tone: keyof typeof TONES; children: React.ReactNode }) {
  return <span className={`rounded-lg px-2 py-1 ${TONES[tone]}`}>{children}</span>;
}
