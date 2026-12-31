import type { Condition, Platform, ShippingMethod, SoldPlace } from "./types";

export const PLATFORM_NAMES: Record<Platform, string> = {
  daangn: "당근",
  bunjang: "번개장터",
  fruits: "후르츠",
};

export const SOLD_PLACE_NAMES: Record<SoldPlace, string> = {
  ...PLATFORM_NAMES,
  other: "그 밖의 곳",
};

export const CONDITION_LABELS: Record<Condition, string> = {
  new: "미사용(새상품)",
  like_new: "사용감 거의 없음",
  used: "사용감 있음",
  worn: "사용감 많음",
};

export const SHIPPING_LABELS: Record<ShippingMethod, string> = {
  included: "가격에 포함",
  prepaid: "선불",
  cod: "착불",
};

/** 근거: reports/ 의 플랫폼별 정책 정리 */
export const PLATFORM_CAUTIONS: Record<Platform, string> = {
  daangn: "같은 물건을 다시 올리면 홈에 안 보일 수 있어요. 이미 올린 글은 끌어올리기를 쓰세요.",
  bunjang: "설명에 외부 링크를 넣지 마세요.",
  fruits: "필터·보정한 사진은 안 돼요. 하자는 사진과 설명에 모두 넣으세요.",
};

export function formatPrice(price: number | null): string {
  return price === null ? "가격 없음" : `${price.toLocaleString("ko-KR")}원`;
}
