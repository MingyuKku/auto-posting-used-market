import { describe, expect, it } from "vitest";
import { composeDescription } from "./description";
import { fruitsShippingCap, platformWarnings } from "./rules";
import { livePlatforms, takedownList } from "./takedown";
import type { Item, ItemFields, PhotoInfo } from "./types";

const empty: ItemFields = {
  title: "",
  price: null,
  description: "",
  condition: null,
  defects: "",
  brand: "",
  size: "",
  measurements: "",
  material: "",
  components: "",
  shipping_method: null,
  shipping_fee: null,
  negotiable: null,
  platforms: [],
};

const filled: ItemFields = {
  ...empty,
  price: 85_000,
  brand: "없음",
  size: "100",
  measurements: "어깨 45",
  material: "울",
  components: "없음",
};

const photo: PhotoInfo = { width: 1200, height: 1200, size_bytes: 1_000_000 };
const photos = (count: number) => Array.from({ length: count }, () => photo);

describe("composeDescription", () => {
  it("직접 쓴 설명 아래에 채운 항목만 한 줄씩 붙인다", () => {
    const text = composeDescription({
      ...empty,
      description: "  몇 번 입었어요.  ",
      condition: "like_new",
      size: "100",
      shipping_method: "prepaid",
      shipping_fee: 3000,
      negotiable: false,
    });
    expect(text).toBe(
      "몇 번 입었어요.\n\n상태: 사용감 거의 없음\n사이즈: 100\n배송비: 선불 3,000원\n네고: 불가",
    );
  });

  it("채운 항목이 없으면 설명만 남는다", () => {
    expect(composeDescription({ ...empty, description: "설명" })).toBe("설명");
    expect(composeDescription(empty)).toBe("");
  });

  it("선불이 아니면 배송비 금액을 붙이지 않는다", () => {
    expect(composeDescription({ ...empty, shipping_method: "cod", shipping_fee: 3000 })).toBe(
      "배송비: 착불",
    );
  });
});

describe("platformWarnings", () => {
  it("후르츠는 사진이 2장이면 3장이 필요하다고 알린다", () => {
    expect(platformWarnings("fruits", filled, photos(2))).toEqual([
      "사진이 3장 이상 필요해요 (지금 2장)",
    ]);
  });

  it("후르츠 조건을 모두 맞추면 알림이 없다", () => {
    expect(platformWarnings("fruits", filled, photos(3))).toEqual([]);
  });

  it("후르츠는 가격, 배송비 상한, 필수 항목을 확인한다", () => {
    expect(platformWarnings("fruits", { ...filled, price: 4999 }, photos(3))).toEqual([
      "가격은 5,000원 이상이어야 해요",
    ]);
    expect(
      platformWarnings(
        "fruits",
        { ...filled, shipping_method: "prepaid", shipping_fee: 8600 },
        photos(3),
      ),
    ).toEqual([]);
    expect(
      platformWarnings(
        "fruits",
        { ...filled, shipping_method: "prepaid", shipping_fee: 10_001 },
        photos(3),
      ),
    ).toEqual(["배송비는 10,000원까지예요"]);
    expect(platformWarnings("fruits", { ...filled, size: " ", material: "" }, photos(3))).toEqual([
      "설명에 필요해요: 사이즈, 소재",
    ]);
  });

  it("후르츠 배송비 상한은 10만 원부터 판매가의 10%다", () => {
    expect(fruitsShippingCap(99_999)).toBe(10_000);
    expect(fruitsShippingCap(100_000)).toBe(10_000);
    expect(fruitsShippingCap(250_000)).toBe(25_000);
  });

  it("번개장터는 사진 장수와 크기를 확인한다", () => {
    const small: PhotoInfo = { width: 500, height: 900, size_bytes: 1 };
    expect(platformWarnings("bunjang", empty, [...photos(12), small])).toEqual([
      "사진은 12장까지예요 (지금 13장)",
      "640×640보다 작은 사진이 1장 있어요",
    ]);
  });

  it("크기를 모르는 사진은 작다고 하지 않는다", () => {
    expect(platformWarnings("bunjang", empty, [{ width: null, height: null, size_bytes: 1 }])).toEqual(
      [],
    );
  });
});

describe("takedown", () => {
  const item: Item = {
    ...empty,
    id: "1",
    status: "sold",
    sold_place: "daangn",
    created_at: "",
    photos: [],
    listings: [
      { platform: "fruits", taken_down_at: "2026-12-31T00:00:00Z" },
      { platform: "daangn", taken_down_at: null },
      { platform: "bunjang", taken_down_at: null },
    ],
  };

  it("팔린 곳을 뺀 올린 곳이 내릴 목록이 된다", () => {
    expect(takedownList(item)).toEqual([
      { platform: "bunjang", done: false },
      { platform: "fruits", done: true },
    ]);
  });

  it("판매중이면 내릴 것이 없다", () => {
    expect(takedownList({ ...item, status: "selling", sold_place: null })).toEqual([]);
  });

  it("내린 곳은 올라가 있는 곳에서 뺀다", () => {
    expect(livePlatforms(item)).toEqual(["daangn", "bunjang"]);
  });
});
