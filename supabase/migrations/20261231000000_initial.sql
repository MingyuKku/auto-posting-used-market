create table public.items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null default '',
  price integer check (price >= 0),
  description text not null default '',
  condition text check (condition in ('new', 'like_new', 'used', 'worn')),
  defects text not null default '',
  brand text not null default '',
  size text not null default '',
  measurements text not null default '',
  material text not null default '',
  components text not null default '',
  shipping_method text check (shipping_method in ('included', 'prepaid', 'cod')),
  shipping_fee integer check (shipping_fee >= 0),
  negotiable boolean,
  platforms text[] not null default '{}' check (platforms <@ array['daangn', 'bunjang', 'fruits']),
  status text not null default 'selling' check (status in ('selling', 'sold')),
  sold_place text check (sold_place in ('daangn', 'bunjang', 'fruits', 'other')),
  created_at timestamptz not null default now(),
  check ((status = 'sold') = (sold_place is not null))
);

create table public.photos (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.items on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  path text not null,
  position integer not null,
  width integer,
  height integer,
  size_bytes integer not null,
  mime_type text not null
);

create index photos_item_id_idx on public.photos (item_id);

-- 올림 기록. taken_down_at 이 비어 있으면 지금 마켓에 올라가 있는 글이다.
create table public.listings (
  item_id uuid not null references public.items on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  platform text not null check (platform in ('daangn', 'bunjang', 'fruits')),
  posted_at timestamptz not null default now(),
  taken_down_at timestamptz,
  primary key (item_id, platform)
);

alter table public.items enable row level security;
alter table public.photos enable row level security;
alter table public.listings enable row level security;

revoke all on public.items, public.photos, public.listings from anon;
grant select, insert, update, delete on public.items, public.photos, public.listings to authenticated;

create policy "own items" on public.items for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "own photos" on public.photos for all to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.items i where i.id = item_id and i.user_id = (select auth.uid()))
  );

create policy "own listings" on public.listings for all to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.items i where i.id = item_id and i.user_id = (select auth.uid()))
  );

-- 사진은 비공개 버킷에 '<사용자 id>/<글 id>/<파일>' 경로로 저장한다.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 20971520, array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']);

create policy "own photo files" on storage.objects for all to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select auth.uid())::text);
