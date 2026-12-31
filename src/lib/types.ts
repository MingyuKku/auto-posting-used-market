export const PLATFORMS = ["daangn", "bunjang", "fruits"] as const;

export type Platform = (typeof PLATFORMS)[number];
export type SoldPlace = Platform | "other";
export type Condition = "new" | "like_new" | "used" | "worn";
export type ShippingMethod = "included" | "prepaid" | "cod";

export type ItemFields = {
  title: string;
  price: number | null;
  description: string;
  condition: Condition | null;
  defects: string;
  brand: string;
  size: string;
  measurements: string;
  material: string;
  components: string;
  shipping_method: ShippingMethod | null;
  shipping_fee: number | null;
  negotiable: boolean | null;
  platforms: Platform[];
};

export type PhotoInfo = {
  width: number | null;
  height: number | null;
  size_bytes: number;
};

export type Photo = PhotoInfo & {
  id: string;
  path: string;
  position: number;
  mime_type: string;
};

export type Listing = {
  platform: Platform;
  taken_down_at: string | null;
};

export type Item = ItemFields & {
  id: string;
  status: "selling" | "sold";
  sold_place: SoldPlace | null;
  created_at: string;
  photos: Photo[];
  listings: Listing[];
};
