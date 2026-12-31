"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  createItem,
  deleteItem,
  getItem,
  getPhotoUrls,
  randomId,
  savePhotos,
  updateItem,
  type DraftPhoto,
} from "@/lib/data";
import { CONDITION_LABELS, PLATFORM_NAMES, SHIPPING_LABELS } from "@/lib/labels";
import { platformWarnings } from "@/lib/rules";
import { livePlatforms } from "@/lib/takedown";
import {
  PLATFORMS,
  type Condition,
  type Item,
  type ItemFields,
  type Photo,
  type ShippingMethod,
} from "@/lib/types";
import {
  BottomBar,
  Chip,
  ErrorText,
  Header,
  Loading,
  PrimaryButton,
  TextInput,
  errorMessage,
} from "./ui";

const FRUITS_FIELDS = [
  ["brand", "브랜드", "없으면 '없음'"],
  ["size", "사이즈", "100"],
  ["measurements", "실측(cm)", "어깨, 가슴, 총장"],
  ["material", "소재", "울 90%"],
  ["components", "구성품", "없으면 '없음'"],
] as const;

function toFields(item?: Item): ItemFields {
  return {
    title: item?.title ?? "",
    price: item?.price ?? null,
    description: item?.description ?? "",
    condition: item?.condition ?? null,
    defects: item?.defects ?? "",
    brand: item?.brand ?? "",
    size: item?.size ?? "",
    measurements: item?.measurements ?? "",
    material: item?.material ?? "",
    components: item?.components ?? "",
    shipping_method: item?.shipping_method ?? null,
    shipping_fee: item?.shipping_fee ?? null,
    negotiable: item?.negotiable ?? null,
    platforms: item?.platforms ?? [...PLATFORMS],
  };
}

export function EditScreen({ id }: { id: string }) {
  const [loaded, setLoaded] = useState<{ item: Item; urls: Record<string, string> }>();
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    getItem(id)
      .then(async (item) => {
        const urls = await getPhotoUrls(item.photos);
        if (alive) setLoaded({ item, urls });
      })
      .catch((e) => alive && setError(errorMessage(e)));
    return () => {
      alive = false;
    };
  }, [id]);

  if (loaded) return <ItemForm item={loaded.item} urls={loaded.urls} />;
  return (
    <>
      <Header title="글 수정" />
      {error ? <ErrorText>{error}</ErrorText> : <Loading />}
    </>
  );
}

export function ItemForm({ item, urls = {} }: { item?: Item; urls?: Record<string, string> }) {
  const router = useRouter();
  const [fields, setFields] = useState(() => toFields(item));
  const [photos, setPhotos] = useState<DraftPhoto[]>(
    () =>
      item?.photos.map((p) => ({
        key: p.id,
        saved: p,
        previewUrl: urls[p.path],
        width: p.width,
        height: p.height,
        size_bytes: p.size_bytes,
      })) ?? [],
  );
  const [removed, setRemoved] = useState<Photo[]>([]);
  const [busy, setBusy] = useState(false);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState("");
  // 저장이 중간에 실패해도 같은 글을 두 번 만들지 않는다.
  const savedId = useRef(item?.id);

  const set = <K extends keyof ItemFields>(key: K, value: ItemFields[K]) =>
    setFields((current) => ({ ...current, [key]: value }));

  const live = item ? livePlatforms(item) : [];
  const showFruits =
    fields.platforms.includes("fruits") || FRUITS_FIELDS.some(([key]) => fields[key]);
  const warnings = PLATFORMS.filter((p) => fields.platforms.includes(p)).flatMap((p) =>
    platformWarnings(p, fields, photos).map((message) => `${PLATFORM_NAMES[p]}: ${message}`),
  );

  async function addFiles(files: File[]) {
    setAdding(true);
    // 큰 사진을 한꺼번에 열면 휴대폰 메모리가 모자랄 수 있어 한 장씩 연다.
    for (const file of files) {
      let width = null;
      let height = null;
      try {
        const bitmap = await createImageBitmap(file);
        ({ width, height } = bitmap);
        bitmap.close();
      } catch {
        // 브라우저가 못 여는 형식이면 크기 확인을 건너뛴다.
      }
      const previewUrl = URL.createObjectURL(file);
      const draft = { key: randomId(), file, previewUrl, width, height, size_bytes: file.size };
      setPhotos((current) => [...current, draft]);
    }
    setAdding(false);
  }

  function moveForward(index: number) {
    setPhotos((current) => {
      const next = [...current];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  }

  function removePhoto(photo: DraftPhoto) {
    if (photo.saved) setRemoved((current) => [...current, photo.saved!]);
    setPhotos((current) => current.filter((p) => p.key !== photo.key));
  }

  async function save() {
    setBusy(true);
    setError("");
    try {
      if (savedId.current) await updateItem(savedId.current, fields);
      else savedId.current = await createItem(fields);
      await savePhotos(savedId.current, photos, removed, (key, saved) =>
        setPhotos((current) =>
          current.map((p) => (p.key === key ? { ...p, saved, file: undefined } : p)),
        ),
      );
      router.replace(`/items/${savedId.current}`);
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
    }
  }

  async function remove() {
    if (!item || !confirm("이 글과 사진을 지울까요? 마켓에 올린 글은 지워지지 않아요.")) return;
    setBusy(true);
    try {
      await deleteItem(item);
      router.replace("/");
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
    }
  }

  return (
    <>
      <Header title={item ? "글 수정" : "새 글"} />
      <main className="flex flex-col gap-5 px-5 pt-2 pb-5">
        {live.length > 0 && (
          <p className="rounded-xl bg-warn px-3 py-2 text-sm leading-5 text-warn-ink">
            이미 올린 곳({live.map((p) => PLATFORM_NAMES[p]).join(", ")})의 글은 그 앱에서도 직접
            고쳐 주세요.
          </p>
        )}

        <Group label="올릴 곳">
          <div className="flex gap-2">
            {PLATFORMS.map((p) => {
              const on = fields.platforms.includes(p);
              return (
                <Chip
                  key={p}
                  selected={on}
                  onClick={() =>
                    set(
                      "platforms",
                      PLATFORMS.filter((x) => (x === p ? !on : fields.platforms.includes(x))),
                    )
                  }
                >
                  {PLATFORM_NAMES[p]}
                  {on && " ✓"}
                </Chip>
              );
            })}
          </div>
        </Group>

        <Group label={`사진 ${photos.length}장`}>
          <div className="grid grid-cols-3 gap-2">
            {photos.map((photo, index) => (
              <div key={photo.key} className="flex flex-col gap-1">
                {/* eslint-disable-next-line @next/next/no-img-element -- 임시 주소 */}
                <img
                  src={photo.previewUrl}
                  alt={`사진 ${index + 1}`}
                  className="aspect-square w-full rounded-xl bg-track object-cover"
                />
                <div className="flex gap-1 text-[13px] font-semibold">
                  <button
                    type="button"
                    disabled={busy || index === 0}
                    onClick={() => moveForward(index)}
                    className="min-h-11 flex-1 rounded-lg bg-white disabled:opacity-40"
                  >
                    앞으로
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => removePhoto(photo)}
                    className="min-h-11 flex-1 rounded-lg bg-white text-danger"
                  >
                    빼기
                  </button>
                </div>
              </div>
            ))}
            <label className="flex aspect-square cursor-pointer items-center justify-center rounded-xl border border-dashed border-muted/60 bg-white text-sm font-semibold text-muted">
              + 사진
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={busy || adding}
                className="sr-only"
                onChange={(e) => {
                  void addFiles([...(e.target.files ?? [])]);
                  e.target.value = "";
                }}
              />
            </label>
          </div>
          <p className="text-[13px] leading-5 text-muted">
            첫 사진이 대표 사진이에요. 필터 없이 원본 그대로 보내요.
          </p>
        </Group>

        <Field label="제목">
          <TextInput value={fields.title} onChange={(e) => set("title", e.target.value)} />
        </Field>
        <Field label="가격 (원)">
          <NumberInput value={fields.price} onChange={(v) => set("price", v)} />
        </Field>
        <Field label="설명">
          <textarea
            rows={5}
            value={fields.description}
            onChange={(e) => set("description", e.target.value)}
            className="rounded-xl border border-line bg-white px-3.5 py-3 text-base leading-6 font-normal"
          />
        </Field>

        <Group label="상태">
          <div className="grid grid-cols-2 gap-2">
            {(Object.keys(CONDITION_LABELS) as Condition[]).map((c) => (
              <Chip
                key={c}
                selected={fields.condition === c}
                onClick={() => set("condition", fields.condition === c ? null : c)}
              >
                {CONDITION_LABELS[c]}
              </Chip>
            ))}
          </div>
        </Group>

        <Field label="하자 (있을 때만)">
          <TextInput value={fields.defects} onChange={(e) => set("defects", e.target.value)} />
        </Field>

        <Group label="배송비">
          <div className="flex gap-2">
            {(Object.keys(SHIPPING_LABELS) as ShippingMethod[]).map((method) => (
              <Chip
                key={method}
                selected={fields.shipping_method === method}
                onClick={() =>
                  set("shipping_method", fields.shipping_method === method ? null : method)
                }
              >
                {SHIPPING_LABELS[method]}
              </Chip>
            ))}
          </div>
          {fields.shipping_method === "prepaid" && (
            <NumberInput
              aria-label="배송비 금액 (원)"
              placeholder="배송비 금액 (원)"
              value={fields.shipping_fee}
              onChange={(v) => set("shipping_fee", v)}
            />
          )}
        </Group>

        <Group label="네고">
          <div className="flex gap-2">
            {[true, false].map((value) => (
              <Chip
                key={String(value)}
                selected={fields.negotiable === value}
                onClick={() => set("negotiable", fields.negotiable === value ? null : value)}
              >
                {value ? "네고 가능" : "네고 불가"}
              </Chip>
            ))}
          </div>
        </Group>

        {showFruits && (
          <Group label="후르츠에 필요한 정보">
            {FRUITS_FIELDS.map(([key, label, placeholder]) => (
              <label key={key} className="flex items-center gap-3 text-sm">
                <span className="w-16 flex-none">{label}</span>
                <TextInput
                  placeholder={placeholder}
                  value={fields[key]}
                  onChange={(e) => set(key, e.target.value)}
                />
              </label>
            ))}
          </Group>
        )}

        {item && (
          <button
            type="button"
            disabled={busy}
            onClick={remove}
            className="min-h-11 text-sm font-semibold text-danger"
          >
            글 삭제
          </button>
        )}
      </main>

      <BottomBar>
        <p
          role="status"
          className={`rounded-xl px-3 py-2 text-[13px] leading-5 whitespace-pre-line ${
            warnings.length || !fields.platforms.length
              ? "bg-warn text-warn-ink"
              : "bg-ok text-ok-ink"
          }`}
        >
          {!fields.platforms.length
            ? "올릴 곳을 골라 주세요."
            : warnings.length
              ? warnings.join("\n")
              : "고른 곳에 모두 올릴 수 있어요."}
        </p>
        <ErrorText>{error}</ErrorText>
        <PrimaryButton onClick={save} disabled={busy || adding}>
          {busy ? "저장하는 중…" : adding ? "사진 불러오는 중…" : "저장하고 올리기"}
        </PrimaryButton>
      </BottomBar>
    </>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-2">
      <legend className="mb-2 text-[15px] font-bold">{label}</legend>
      {children}
    </fieldset>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2 text-[15px] font-bold">
      {label}
      {children}
    </label>
  );
}

function NumberInput({
  value,
  onChange,
  ...props
}: {
  value: number | null;
  onChange: (value: number | null) => void;
  placeholder?: string;
  "aria-label"?: string;
}) {
  return (
    <TextInput
      {...props}
      inputMode="numeric"
      value={value === null ? "" : value.toLocaleString("ko-KR")}
      onChange={(e) => {
        const digits = e.target.value.replace(/\D/g, "").slice(0, 9);
        onChange(digits ? Number(digits) : null);
      }}
    />
  );
}
