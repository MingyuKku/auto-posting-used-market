import { PLATFORMS, type Item, type Platform } from "./types";

/** 지금 마켓에 올라가 있는 곳 */
export function livePlatforms(item: Item): Platform[] {
  return PLATFORMS.filter((platform) =>
    item.listings.some((l) => l.platform === platform && l.taken_down_at === null),
  );
}

/** 팔린 곳을 뺀, 올렸던 곳. done 은 이미 내렸다는 뜻이다. */
export function takedownList(item: Item): { platform: Platform; done: boolean }[] {
  if (item.status !== "sold") return [];
  return PLATFORMS.filter((platform) => platform !== item.sold_place).flatMap((platform) => {
    const listing = item.listings.find((l) => l.platform === platform);
    return listing ? [{ platform, done: listing.taken_down_at !== null }] : [];
  });
}

export function pendingTakedowns(item: Item): Platform[] {
  return takedownList(item)
    .filter((t) => !t.done)
    .map((t) => t.platform);
}
