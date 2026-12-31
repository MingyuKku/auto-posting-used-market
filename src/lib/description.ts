import { CONDITION_LABELS, SHIPPING_LABELS, formatPrice } from "./labels";
import type { ItemFields } from "./types";

function shippingText(item: ItemFields): string {
  if (!item.shipping_method) return "";
  const label = SHIPPING_LABELS[item.shipping_method];
  return item.shipping_method === "prepaid" && item.shipping_fee !== null
    ? `${label} ${formatPrice(item.shipping_fee)}`
    : label;
}

/** 복사·공유하는 설명. 직접 쓴 설명 아래에 채운 항목을 한 줄씩 붙인다. */
export function composeDescription(item: ItemFields): string {
  const entries: [string, string][] = [
    ["상태", item.condition ? CONDITION_LABELS[item.condition] : ""],
    ["하자", item.defects],
    ["브랜드", item.brand],
    ["사이즈", item.size],
    ["실측(cm)", item.measurements],
    ["소재", item.material],
    ["구성품", item.components],
    ["배송비", shippingText(item)],
    ["네고", item.negotiable === null ? "" : item.negotiable ? "가능" : "불가"],
  ];
  const lines = entries
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label}: ${value.trim()}`);

  return [item.description.trim(), lines.join("\n")].filter(Boolean).join("\n\n");
}
