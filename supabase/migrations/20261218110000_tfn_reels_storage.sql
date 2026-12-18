-- TFN member clips: private object storage linked to readable community posts.
alter table public.posts
  add column if not exists media_asset_id uuid references public.media_assets(id) on delete set null;

create index if not exists posts_media_asset_id_idx
  on public.posts(media_asset_id) where media_asset_id is not null;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('tfn-reels', 'tfn-reels', false, 52428800, array['video/mp4', 'video/webm', 'video/quicktime'])
on conflict (id) do update
set public = false,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "TFN members upload own clips" on storage.objects;
create policy "TFN members upload own clips"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'tfn-reels'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);

drop policy if exists "TFN members read clips from readable posts" on storage.objects;
create policy "TFN members read clips from readable posts"
on storage.objects for select to authenticated
using (
  bucket_id = 'tfn-reels'
  and (
    (storage.foldername(name))[1] = (select auth.uid()::text)
    or exists (
      select 1
      from public.media_assets media
      join public.posts post on post.media_asset_id = media.id
      where media.storage_path = storage.objects.name
        and (
          post.author_id = (select auth.uid())
          or (select private.is_admin())
          or (
            post.status = 'published'
            and not (select private.is_blocked(post.author_id))
            and (
              post.visibility in ('public', 'members')
              or (post.visibility = 'connections' and (select private.is_connected(post.author_id)))
              or (post.visibility = 'role' and post.required_role_key is not null and (select private.has_role(post.required_role_key)))
            )
          )
        )
    )
  )
);

drop policy if exists "TFN members delete own clips" on storage.objects;
create policy "TFN members delete own clips"
on storage.objects for delete to authenticated
using (
  bucket_id = 'tfn-reels'
  and (storage.foldername(name))[1] = (select auth.uid()::text)
);
