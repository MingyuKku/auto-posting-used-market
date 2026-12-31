// 로컬 Supabase에 대한 접근 규칙 시험. 실행: pnpm test:db
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const { API_URL, PUBLISHABLE_KEY, SECRET_KEY } = process.env;
const options = { auth: { persistSession: false } };
const password = "access-test-password";
const run = Date.now();
const jpeg = new Blob([new Uint8Array([0xff, 0xd8, 0xff, 0xd9])], { type: "image/jpeg" });

// 원격 프로젝트에는 시험 계정을 만들지 않는다.
const isLocal = !!API_URL && /^http:\/\/(127\.0\.0\.1|localhost)[:/]/.test(API_URL);

describe.skipIf(!isLocal)("접근 규칙", () => {
  let admin: SupabaseClient;
  let anon: SupabaseClient;
  let owner: SupabaseClient;
  let other: SupabaseClient;
  const userIds: string[] = [];
  let ownerId = "";
  let itemId = "";
  let photoPath = "";

  async function signIn(email: string) {
    const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
    if (created.error) throw created.error;
    userIds.push(created.data.user.id);
    const client = createClient(API_URL!, PUBLISHABLE_KEY!, options);
    const signedIn = await client.auth.signInWithPassword({ email, password });
    if (signedIn.error) throw signedIn.error;
    return { client, id: created.data.user.id };
  }

  beforeAll(async () => {
    admin = createClient(API_URL!, SECRET_KEY!, options);
    anon = createClient(API_URL!, PUBLISHABLE_KEY!, options);
    ({ client: owner, id: ownerId } = await signIn(`owner-${run}@example.test`));
    ({ client: other } = await signIn(`other-${run}@example.test`));

    const item = await owner
      .from("items")
      .insert({ title: "내 글", platforms: ["daangn"] })
      .select("id")
      .single();
    if (item.error) throw item.error;
    itemId = item.data.id;

    photoPath = `${ownerId}/${itemId}/a.jpg`;
    const uploaded = await owner.storage.from("photos").upload(photoPath, jpeg);
    if (uploaded.error) throw uploaded.error;
  });

  afterAll(async () => {
    if (photoPath) await admin.storage.from("photos").remove([photoPath]);
    for (const id of userIds) await admin.auth.admin.deleteUser(id);
  });

  it("가입할 수 없다", async () => {
    const { data, error } = await anon.auth.signUp({
      email: `signup-${run}@example.test`,
      password,
    });
    expect(error).not.toBeNull();
    expect(data.user).toBeNull();
  });

  it("주인은 자기 글과 사진을 읽는다", async () => {
    const items = await owner.from("items").select("id").eq("id", itemId);
    expect(items.data).toHaveLength(1);
    const file = await owner.storage.from("photos").download(photoPath);
    expect(file.error).toBeNull();
  });

  it("로그인하지 않으면 글과 사진을 읽을 수 없다", async () => {
    const items = await anon.from("items").select("id");
    expect(items.data ?? []).toHaveLength(0);
    const file = await anon.storage.from("photos").download(photoPath);
    expect(file.error).not.toBeNull();
    const publicUrl = anon.storage.from("photos").getPublicUrl(photoPath).data.publicUrl;
    expect((await fetch(publicUrl)).ok).toBe(false);
  });

  it("다른 사용자는 읽거나 고치거나 덧붙일 수 없다", async () => {
    expect((await other.from("items").select("id")).data).toHaveLength(0);
    const updated = await other.from("items").update({ title: "바꿈" }).eq("id", itemId).select();
    expect(updated.data).toHaveLength(0);
    const listing = await other.from("listings").insert({ item_id: itemId, platform: "daangn" });
    expect(listing.error).not.toBeNull();
    const photo = await other
      .from("photos")
      .insert({ item_id: itemId, path: "x", position: 0, size_bytes: 1, mime_type: "image/jpeg" });
    expect(photo.error).not.toBeNull();
    expect((await other.storage.from("photos").download(photoPath)).error).not.toBeNull();
    const intruded = await other.storage.from("photos").upload(`${ownerId}/${itemId}/b.jpg`, jpeg);
    expect(intruded.error).not.toBeNull();
  });
});
