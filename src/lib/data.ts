import { supabase } from "./supabase";
import type { Item, ItemFields, Photo, PhotoInfo, Platform, SoldPlace } from "./types";

const ITEM_SELECT =
  "*, photos(id, path, position, width, height, size_bytes, mime_type), listings(platform, taken_down_at)";

/** 작성 화면의 사진. 저장된 것(saved)이거나 아직 올리지 않은 파일(file)이다. */
export type DraftPhoto = PhotoInfo & {
  key: string;
  previewUrl: string;
  saved?: Photo;
  file?: File;
};

export function randomId(): string {
  // crypto.randomUUID 는 HTTPS 가 아니면 없다.
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function sortPhotos(item: Item): Item {
  return { ...item, photos: [...item.photos].sort((a, b) => a.position - b.position) };
}

export async function listItems(): Promise<Item[]> {
  const { data, error } = await supabase()
    .from("items")
    .select(ITEM_SELECT)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data as Item[]).map(sortPhotos);
}

export async function getItem(id: string): Promise<Item> {
  const { data, error } = await supabase()
    .from("items")
    .select(ITEM_SELECT)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error("글을 찾을 수 없어요");
  return sortPhotos(data as Item);
}

/** 비공개 사진을 화면에 보여 줄 1시간짜리 주소 */
export async function getPhotoUrls(photos: Photo[]): Promise<Record<string, string>> {
  if (!photos.length) return {};
  const { data, error } = await supabase()
    .storage.from("photos")
    .createSignedUrls(
      photos.map((p) => p.path),
      3600,
    );
  if (error) throw error;
  return Object.fromEntries(
    data.flatMap(({ path, signedUrl }) => (path && signedUrl ? [[path, signedUrl]] : [])),
  );
}

export async function downloadPhotoFiles(photos: Photo[]): Promise<File[]> {
  return Promise.all(
    photos.map(async (photo, index) => {
      const { data, error } = await supabase().storage.from("photos").download(photo.path);
      if (error) throw error;
      const extension = photo.path.split(".").pop();
      return new File([data], `photo-${index + 1}.${extension}`, { type: photo.mime_type });
    }),
  );
}

export async function createItem(fields: ItemFields): Promise<string> {
  const { data, error } = await supabase().from("items").insert(fields).select("id").single();
  if (error) throw error;
  return data.id as string;
}

export async function updateItem(id: string, fields: ItemFields): Promise<void> {
  const { error } = await supabase().from("items").update(fields).eq("id", id);
  if (error) throw error;
}

/**
 * 빼낸 사진을 지우고, 남은 사진의 순서를 맞추고, 새 사진을 올린다.
 * 중간에 실패해도 다시 저장할 때 겹치지 않게, 올린 사진은 onSaved 로 바로 알린다.
 */
export async function savePhotos(
  itemId: string,
  drafts: DraftPhoto[],
  removed: Photo[],
  onSaved: (key: string, photo: Photo) => void,
): Promise<void> {
  const db = supabase();

  if (removed.length) {
    const { error } = await db
      .from("photos")
      .delete()
      .in(
        "id",
        removed.map((p) => p.id),
      );
    if (error) throw error;
    await db.storage.from("photos").remove(removed.map((p) => p.path));
  }

  const { data: session } = await db.auth.getSession();
  const userId = session.session?.user.id;
  if (!userId) throw new Error("다시 로그인해 주세요");

  for (const [position, draft] of drafts.entries()) {
    if (draft.saved) {
      if (draft.saved.position === position) continue;
      const { error } = await db.from("photos").update({ position }).eq("id", draft.saved.id);
      if (error) throw error;
      onSaved(draft.key, { ...draft.saved, position });
      continue;
    }

    const file = draft.file!;
    const extension = file.type.split("/")[1]?.replace("jpeg", "jpg") || "jpg";
    const path = `${userId}/${itemId}/${randomId()}.${extension}`;
    const uploaded = await db.storage.from("photos").upload(path, file, { contentType: file.type });
    if (uploaded.error) throw uploaded.error;

    const { data, error } = await db
      .from("photos")
      .insert({
        item_id: itemId,
        path,
        position,
        width: draft.width,
        height: draft.height,
        size_bytes: draft.size_bytes,
        mime_type: file.type,
      })
      .select("id, path, position, width, height, size_bytes, mime_type")
      .single();
    if (error) throw error;
    onSaved(draft.key, data as Photo);
  }
}

export async function deleteItem(item: Item): Promise<void> {
  const db = supabase();
  if (item.photos.length) {
    const { error } = await db.storage.from("photos").remove(item.photos.map((p) => p.path));
    if (error) throw error;
  }
  const { error } = await db.from("items").delete().eq("id", item.id);
  if (error) throw error;
}

export async function setPosted(itemId: string, platform: Platform, posted: boolean) {
  const table = supabase().from("listings");
  const { error } = posted
    ? await table.upsert({
        item_id: itemId,
        platform,
        posted_at: new Date().toISOString(),
        taken_down_at: null,
      })
    : await table.delete().eq("item_id", itemId).eq("platform", platform);
  if (error) throw error;
}

export async function setSold(itemId: string, place: SoldPlace | null) {
  const { error } = await supabase()
    .from("items")
    .update({ status: place ? "sold" : "selling", sold_place: place })
    .eq("id", itemId);
  if (error) throw error;
}

export async function setTakenDown(itemId: string, platform: Platform, done: boolean) {
  const { error } = await supabase()
    .from("listings")
    .update({ taken_down_at: done ? new Date().toISOString() : null })
    .eq("item_id", itemId)
    .eq("platform", platform);
  if (error) throw error;
}
