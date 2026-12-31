"use client";

import Link from "next/link";
import { setSold, setTakenDown } from "@/lib/data";
import { PLATFORM_NAMES, SOLD_PLACE_NAMES } from "@/lib/labels";
import { takedownList } from "@/lib/takedown";
import type { Platform, SoldPlace } from "@/lib/types";
import { BottomBar, Chip, ErrorText, Header, Loading, primaryClass } from "./ui";
import { useItem } from "./useItem";

const HOW_TO: Record<Platform, string> = {
  daangn: "당근 앱에서 글을 내리세요.",
  bunjang: "번개장터 앱에서 글을 내리세요.",
  fruits: "후르츠 앱에서 글을 내리세요. 진행 중인 네고는 취소돼요.",
};

export function SoldScreen({ id }: { id: string }) {
  const { item, error, change } = useItem(id);

  if (!item) {
    return (
      <>
        <Header title="팔림 처리" />
        {error ? <ErrorText>{error}</ErrorText> : <Loading />}
      </>
    );
  }

  const todos = takedownList(item);
  const left = todos.filter((t) => !t.done).length;

  return (
    <>
      <Header title={item.title || "제목 없음"} />
      <main className="flex flex-col gap-6 px-5 pt-3 pb-4">
        <ErrorText>{error}</ErrorText>

        <section className="flex flex-col gap-2.5">
          <h2 className="text-[17px] font-bold">어디에서 팔렸나요?</h2>
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(SOLD_PLACE_NAMES) as SoldPlace[]).map((place) => (
              <Chip
                key={place}
                selected={item.sold_place === place}
                onClick={() => change(() => setSold(id, place))}
              >
                {SOLD_PLACE_NAMES[place]}
              </Chip>
            ))}
          </div>
          {item.status === "selling" && (
            <p className="text-[13px] text-muted">팔린 곳을 누르면 저장돼요.</p>
          )}
        </section>

        {item.status === "sold" && (
          <section className="flex flex-col gap-2.5">
            <h2 className="text-[17px] font-bold">
              {todos.length ? "아래 글을 내려 주세요" : "내릴 글이 없어요"}
            </h2>
            {todos.map(({ platform, done }) => (
              <label key={platform} className="flex items-start gap-3.5 rounded-2xl bg-white p-4">
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => change(() => setTakenDown(id, platform, !done))}
                  className="size-6 flex-none accent-accent"
                />
                <span className="flex flex-col gap-1">
                  <span className="font-bold">{PLATFORM_NAMES[platform]} 글 내리기</span>
                  <span className="text-sm leading-5 text-muted">{HOW_TO[platform]}</span>
                </span>
              </label>
            ))}
            {todos.length > 0 && (
              <p className="text-[13px] leading-5 text-muted">
                각 앱에서 직접 내린 뒤 체크하세요. 남은 곳은 목록 위에 계속 알려드려요.
              </p>
            )}
            <button
              type="button"
              onClick={() => change(() => setSold(id, null))}
              className="min-h-11 text-sm font-semibold text-accent"
            >
              판매중으로 되돌리기
            </button>
          </section>
        )}
      </main>
      <BottomBar>
        <Link href="/" className={primaryClass}>
          {item.status === "selling" ? "목록으로" : left ? `나중에 하기 (${left}곳 남음)` : "완료"}
        </Link>
      </BottomBar>
    </>
  );
}
