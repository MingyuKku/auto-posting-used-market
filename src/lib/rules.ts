import { formatPrice } from "./labels";
import type { ItemFields, PhotoInfo, Platform } from "./types";

const FRUITS_MIN_PHOTOS = 3;
const FRUITS_MAX_PHOTOS = 10;
const FRUITS_MAX_TOTAL_BYTES = 100 * 1024 * 1024;
const FRUITS_MIN_PRICE = 5_000;
const BUNJANG_MAX_PHOTOS = 12;
const BUNJANG_MIN_SIDE = 640;

const FRUITS_REQUIRED = [
  ["brand", "브랜드"],
  ["size", "사이즈"],
  ["measurements", "실측"],
  ["material", "소재"],
  ["components", "구성품"],
] as const;

export function fruitsShippingCap(price: number): number {
  return price >= 100_000 ? Math.floor(price / 10) : 10_000;
}

function fruitsWarnings(item: ItemFields, photos: PhotoInfo[]): string[] {
  const warnings: string[] = [];
  const count = photos.length;

  if (count < FRUITS_MIN_PHOTOS) {
    warnings.push(`사진이 ${FRUITS_MIN_PHOTOS}장 이상 필요해요 (지금 ${count}장)`);
  }
  if (count > FRUITS_MAX_PHOTOS) {
    warnings.push(`사진은 ${FRUITS_MAX_PHOTOS}장까지예요 (지금 ${count}장)`);
  }
  if (photos.reduce((sum, p) => sum + p.size_bytes, 0) > FRUITS_MAX_TOTAL_BYTES) {
    warnings.push("사진 용량 합계가 100MB를 넘어요");
  }
  if (item.price === null || item.price < FRUITS_MIN_PRICE) {
    warnings.push(`가격은 ${formatPrice(FRUITS_MIN_PRICE)} 이상이어야 해요`);
  }
  if (item.shipping_method === "prepaid" && item.shipping_fee !== null && item.price !== null) {
    const cap = fruitsShippingCap(item.price);
    if (item.shipping_fee > cap) warnings.push(`배송비는 ${formatPrice(cap)}까지예요`);
  }

  const missing = FRUITS_REQUIRED.filter(([key]) => !item[key].trim()).map(([, label]) => label);
  if (missing.length) warnings.push(`설명에 필요해요: ${missing.join(", ")}`);

  return warnings;
}

function bunjangWarnings(photos: PhotoInfo[]): string[] {
  const warnings: string[] = [];

  if (photos.length > BUNJANG_MAX_PHOTOS) {
    warnings.push(`사진은 ${BUNJANG_MAX_PHOTOS}장까지예요 (지금 ${photos.length}장)`);
  }
  const small = photos.filter(
    (p) =>
      p.width !== null &&
      p.height !== null &&
      Math.min(p.width, p.height) < BUNJANG_MIN_SIDE,
  ).length;
  if (small) {
    warnings.push(`${BUNJANG_MIN_SIDE}×${BUNJANG_MIN_SIDE}보다 작은 사진이 ${small}장 있어요`);
  }

  return warnings;
}

/** 저장을 막지 않는다. 화면에 알리기만 한다. */
export function platformWarnings(
  platform: Platform,
  item: ItemFields,
  photos: PhotoInfo[],
): string[] {
  if (platform === "fruits") return fruitsWarnings(item, photos);
  if (platform === "bunjang") return bunjangWarnings(photos);
  return [];
}
