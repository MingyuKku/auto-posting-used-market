"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { downloadPhotoFiles, setPosted } from "@/lib/data";
import { composeDescription } from "@/lib/description";
import { PLATFORM_CAUTIONS, PLATFORM_NAMES, formatPrice } from "@/lib/labels";
import { platformWarnings } from "@/lib/rules";
import { livePlatforms } from "@/lib/takedown";
import { PLATFORMS, type Photo, type Platform } from "@/lib/types";
import {
  BottomBar,
  ErrorText,
  Header,
  Loading,
  PrimaryButton,
  Tabs,
  errorMessage,
} from "./ui";
import { useItem } from "./useItem";

const headerLink = "flex min-h-11 items-center px-2 text-sm font-semibold text-accent";

/** 공유는 누른 직후에 호출해야 해서, 사진 파일을 화면을 열 때 미리 받아 둔다. */
function usePhotoFiles(photos: Photo[] | undefined) {
  const [files, setFiles] = useState<File[]>();
  const [error, setError] = useState("");
  const key = photos ? JSON.stringify(photos) : "";

  useEffect(() => {
    if (!key) return;
    let alive = true;
    downloadPhotoFiles(JSON.parse(key) as Photo[]).then(
      (next) => alive && setFiles(next),
      (e) => alive && setError(`사진을 받지 못했어요: ${errorMessage(e)}`),
    );
    return () => {
      alive = false;
    };
  }, [key]);

  return { files, error };
}

export function PostScreen({ id }: { id: string }) {
  const { item, error, change } = useItem(id);
  const photos = usePhotoFiles(item?.photos);
  const [selected, setSelected] = useState<Platform>();
  const [copied, setCopied] = useState("");
  const [notice, setNotice] = useState("");

  if (!item) {
    return (
      <>
        <Header title="올리기" />
        {error ? <ErrorText>{error}</ErrorText> : <Loading />}
      </>
    );
  }

  const live = livePlatforms(item);
  const platforms = PLATFORMS.filter((p) => item.platforms.includes(p) || live.includes(p));
  const platform =
    selected && platforms.includes(selected)
      ? selected
      : (platforms.find((p) => !live.includes(p)) ?? platforms[0]);
  const body = composeDescription(item);
  const count = item.photos.length;
  const warnings = platform ? platformWarnings(platform, item, item.photos) : [];

  function copy(what: string, text: string) {
    setNotice("");
    if (!navigator.clipboard) {
      setNotice("복사는 HTTPS 주소에서만 돼요.");
      return;
    }
    navigator.clipboard.writeText(text).then(
      () => setCopied(`${platform}:${what}`),
      () => setNotice("복사하지 못했어요. '복사'를 다시 눌러 주세요."),
    );
  }

  function share() {
    // 복사와 공유는 누른 직후에만 허용되므로 사이에 await 를 두지 않는다.
    copy("body", body);
    const files = photos.files!;
    const fallback = "마켓 앱에서 앨범 사진을 골라 주세요.";
    if (!navigator.canShare?.({ files })) {
      setNotice(`이 브라우저는 사진 공유를 지원하지 않아요. ${fallback}`);
      return;
    }
    navigator.share({ files }).catch((e) => {
      if (e.name !== "AbortError") setNotice(`공유하지 못했어요. ${fallback}`);
    });
  }

  const copyButton = (what: string, text: string, label: string) => (
    <button
      type="button"
      aria-label={`${label} 복사`}
      disabled={!text}
      onClick={() => copy(what, text)}
      className="min-h-11 min-w-19 flex-none rounded-xl border border-accent text-sm font-bold text-accent-strong disabled:opacity-40"
    >
      {copied === `${platform}:${what}` ? "복사됨" : "복사"}
    </button>
  );

  const posted = platform ? live.includes(platform) : false;

  return (
    <>
      <Header title={item.title || "제목 없음"}>
        <Link href={`/items/${id}/edit`} className={headerLink}>
          수정
        </Link>
        <Link href={`/items/${id}/sold`} className={headerLink}>
          팔렸어요
        </Link>
      </Header>

      <main className="flex flex-col gap-2.5 px-5 pt-2 pb-4">
        {item.status === "sold" && (
          <Link href={`/items/${id}/sold`} className="rounded-xl bg-warn p-3 text-sm text-warn-ink">
            팔린 글이에요. 내릴 곳 확인하기
          </Link>
        )}
        <ErrorText>{error || photos.error}</ErrorText>

        {!platform ? (
          <p className="py-10 text-center text-sm text-muted">
            올릴 곳이 없어요. &lsquo;수정&rsquo;에서 골라 주세요.
          </p>
        ) : (
          <>
            <Tabs
              tabs={platforms.map((p) => ({
                id: p,
                label: live.includes(p) ? `${PLATFORM_NAMES[p]} ✓` : PLATFORM_NAMES[p],
              }))}
              active={platform}
              onChange={(next) => {
                setSelected(next);
                setNotice("");
              }}
            />

            {warnings.length > 0 && (
              <ul className="rounded-xl bg-warn px-3 py-2 text-[13px] leading-5 font-bold text-warn-ink">
                {warnings.map((warning) => (
                  <li key={warning}>{warning}</li>
                ))}
              </ul>
            )}

            {count > 0 ? (
              <>
                <PrimaryButton onClick={share} disabled={!photos.files}>
                  {photos.files ? `사진 ${count}장 보내기` : "사진 준비 중…"}
                </PrimaryButton>
                <p className="text-[13px] leading-5 text-muted">
                  설명도 함께 복사돼요. 공유 목록에서 {PLATFORM_NAMES[platform]} 앱을 고르세요.
                  목록에 없으면 앱에서 앨범 사진을 고르면 돼요.
                </p>
              </>
            ) : (
              <p className="text-[13px] leading-5 text-muted">저장한 사진이 없어요.</p>
            )}
            {notice && (
              <p role="alert" className="rounded-xl bg-warn px-3 py-2 text-sm text-warn-ink">
                {notice}
              </p>
            )}

            <div className="flex flex-col divide-y divide-track rounded-2xl bg-white px-3.5">
              <Row label="제목">
                <span className="min-w-0 flex-1 break-words">{item.title}</span>
                {copyButton("title", item.title, "제목")}
              </Row>
              <Row label="가격">
                <span className="min-w-0 flex-1">{formatPrice(item.price)}</span>
                {copyButton("price", item.price === null ? "" : String(item.price), "가격")}
              </Row>
              <Row label="설명">
                <span className="max-h-28 min-w-0 flex-1 overflow-y-auto text-sm leading-5 break-words whitespace-pre-line">
                  {body}
                </span>
                {copyButton("body", body, "설명")}
              </Row>
            </div>

            <div className="flex flex-col gap-1 rounded-2xl bg-warn p-3.5 text-warn-ink">
              <h2 className="text-sm font-bold">{PLATFORM_NAMES[platform]}에서 확인할 것</h2>
              <p className="text-[13px] leading-5">{PLATFORM_CAUTIONS[platform]}</p>
            </div>
          </>
        )}
      </main>

      {platform && (
        <BottomBar>
          <button
            type="button"
            aria-pressed={posted}
            onClick={() => {
              setSelected(platform);
              void change(() => setPosted(id, platform, !posted));
            }}
            className={`min-h-14 rounded-2xl border-2 text-[17px] font-bold ${
              posted ? "border-ok-ink bg-ok text-ok-ink" : "border-accent text-accent-strong"
            }`}
          >
            {posted
              ? `${PLATFORM_NAMES[platform]}에 올림 ✓ (누르면 취소)`
              : `${PLATFORM_NAMES[platform]}에 올렸어요`}
          </button>
        </BottomBar>
      )}
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 py-2.5">
      <span className="w-8 flex-none pt-3 text-[13px] text-muted">{label}</span>
      <div className="flex min-w-0 flex-1 items-start gap-3 [&>span]:pt-2.5">{children}</div>
    </div>
  );
}
