-- TFN Main core schema baseline.
-- Apply only to a dedicated TFN Main Supabase project after review.
-- Never run this against TFN News or another production project.

create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

create table public.role_types (
  role_key text primary key,
  display_name text not null,
  is_restricted boolean not null default true
);
insert into public.role_types(role_key, display_name, is_restricted) values
  ('startup_enthusiast','Startup Enthusiast',false),
  ('founder','Founder',true),
  ('investor_vc','Investor / VC',true),
  ('incubator_accelerator','Incubator / Accelerator',true),
  ('e_cell','E-Cell',true),
  ('organization','Organization',true),
  ('professional_service_provider','Professional / Service Provider',true),
  ('tfn_admin','TFN Admin',true),
  ('moderator','Moderator',true)
on conflict (role_key) do nothing;

create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  handle text,
  display_name text not null,
  headline text not null default '',
  about text not null default '',
  location text not null default '',
  company text not null default '',
  website text not null default '',
  avatar_path text,
  visibility text not null default 'members' check (visibility in ('public','members','connections','private')),
  dating_enabled boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index profiles_handle_lower_uq on public.profiles (lower(handle)) where handle is not null;

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id),
  name text not null,
  slug text not null unique,
  organization_type text not null default 'other',
  website text not null default '',
  description text not null default '',
  verification_status text not null default 'pending' check (verification_status in ('pending','verified','rejected','suspended')),
  visibility text not null default 'public' check (visibility in ('public','members','private')),
  verification_evidence jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.organization_memberships (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  member_role text not null default 'member' check (member_role in ('owner','admin','manager','member')),
  status text not null default 'active' check (status in ('invited','active','suspended','removed')),
  created_at timestamptz not null default now(),
  unique (organization_id, user_id)
);
create table public.role_applications (
  id uuid primary key default gen_random_uuid(),
  applicant_id uuid not null references auth.users(id) on delete cascade,
  role_key text not null references public.role_types(role_key),
  organization_id uuid references public.organizations(id) on delete set null,
  reason text not null check (char_length(reason) between 10 and 3000),
  evidence jsonb not null default '{}'::jsonb,
  status text not null default 'pending' check (status in ('pending','approved','rejected','withdrawn')),
  review_note text,
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  check (role_key <> 'e_cell' or (organization_id is not null and evidence <> '{}'::jsonb))
);
create table public.role_assignments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role_key text not null references public.role_types(role_key),
  organization_id uuid references public.organizations(id) on delete cascade,
  status text not null default 'active' check (status in ('active','revoked')),
  granted_by uuid references auth.users(id),
  granted_at timestamptz not null default now(),
  revoked_at timestamptz,
  unique nulls not distinct (user_id, role_key, organization_id)
);
create table public.audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id),
  event_type text not null,
  entity_type text not null,
  entity_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.follows (
  follower_id uuid not null references auth.users(id) on delete cascade,
  followed_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, followed_id),
  check (follower_id <> followed_id)
);
create index follows_followed_idx on public.follows(followed_id);
create table public.connection_requests (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  note text not null default '' check (char_length(note) <= 1000),
  status text not null default 'pending' check (status in ('pending','accepted','declined','withdrawn')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (sender_id <> recipient_id)
);
create unique index connection_requests_pending_uq on public.connection_requests(sender_id,recipient_id) where status='pending';
create table public.connections (
  user_a uuid not null references auth.users(id) on delete cascade,
  user_b uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_a,user_b),
  check (user_a < user_b)
);
create table public.blocks (
  blocker_id uuid not null references auth.users(id) on delete cascade,
  blocked_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id,blocked_id),
  check (blocker_id <> blocked_id)
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 5000),
  visibility text not null default 'public' check (visibility in ('public','members','connections','role')),
  required_role_key text references public.role_types(role_key),
  status text not null default 'published' check (status in ('draft','published','removed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((visibility='role' and required_role_key is not null) or (visibility<>'role' and required_role_key is null))
);
create index posts_feed_idx on public.posts(status,created_at desc);
create table public.post_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index post_comments_post_idx on public.post_comments(post_id,created_at);
create table public.post_reactions (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  reaction text not null default 'appreciate' check (reaction in ('appreciate','insightful','support')),
  created_at timestamptz not null default now(),
  primary key (post_id,user_id)
);

create table public.communities (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id),
  name text not null check (char_length(name) between 2 and 120),
  description text not null default '',
  topic text not null default '',
  visibility text not null default 'public' check (visibility in ('public','members','private')),
  status text not null default 'pending_review' check (status in ('draft','pending_review','published','suspended')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.community_memberships (
  community_id uuid not null references public.communities(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  member_role text not null default 'member' check (member_role in ('owner','moderator','member')),
  status text not null default 'active' check (status in ('pending','active','removed','banned')),
  joined_at timestamptz not null default now(),
  primary key (community_id,user_id)
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id),
  organization_id uuid references public.organizations(id) on delete set null,
  title text not null check (char_length(title) between 3 and 180),
  description text not null default '',
  format text not null default 'online' check (format in ('online','in_person','hybrid')),
  location text not null default '',
  starts_at timestamptz not null,
  ends_at timestamptz,
  capacity integer check (capacity is null or capacity > 0),
  visibility text not null default 'public' check (visibility in ('public','members','private')),
  status text not null default 'pending_review' check (status in ('draft','pending_review','published','cancelled','completed')),
  attendee_visibility text not null default 'hidden' check (attendee_visibility in ('hidden','visible')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ends_at is null or ends_at > starts_at)
);
create index events_start_idx on public.events(status,starts_at);
create table public.event_registrations (
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'registered' check (status in ('registered','cancelled')),
  attendance_visible boolean not null default false,
  registered_at timestamptz not null default now(),
  primary key (event_id,user_id)
);
create table public.event_waitlist_entries (
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  position bigint generated always as identity,
  created_at timestamptz not null default now(),
  primary key (event_id,user_id)
);
create table public.event_checkins (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  token_digest text not null unique,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now(),
  unique (event_id,user_id)
);

create table public.opportunities (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id),
  organization_id uuid references public.organizations(id) on delete set null,
  kind text not null check (kind in ('hiring','funding','program','collaboration','service','other')),
  title text not null check (char_length(title) between 3 and 180),
  description text not null default '',
  location text not null default '',
  visibility text not null default 'public' check (visibility in ('public','members','role')),
  required_role_key text references public.role_types(role_key),
  status text not null default 'draft' check (status in ('draft','pending_review','published','closed','removed')),
  closes_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((visibility='role' and required_role_key is not null) or (visibility<>'role' and required_role_key is null))
);
create index opportunities_feed_idx on public.opportunities(status,created_at desc);
create table public.opportunity_applications (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references public.opportunities(id) on delete cascade,
  applicant_id uuid not null references auth.users(id) on delete cascade,
  note text not null default '' check (char_length(note) <= 3000),
  link text not null default '',
  status text not null default 'submitted' check (status in ('submitted','viewed','shortlisted','rejected','withdrawn','accepted')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (opportunity_id,applicant_id)
);

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  context text not null check (context in ('social','professional','dating')),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.conversation_participants (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (conversation_id,user_id)
);
create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 10000),
  created_at timestamptz not null default now(),
  edited_at timestamptz
);
create index messages_conversation_idx on public.messages(conversation_id,created_at);
create table public.conversation_context_requests (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  requester_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  requested_context text not null check (requested_context in ('social','professional')),
  status text not null default 'pending' check (status in ('pending','accepted','rejected','cancelled')),
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  check (requester_id <> recipient_id)
);

create table public.dating_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  bio text not null default '',
  location text not null default '',
  interests text[] not null default '{}',
  discoverable boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table public.dating_interests (
  sender_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (sender_id,recipient_id),
  check (sender_id <> recipient_id)
);
create table public.matches (
  id uuid primary key default gen_random_uuid(),
  user_a uuid not null references auth.users(id) on delete cascade,
  user_b uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  check (user_a < user_b),
  unique (user_a,user_b)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null,
  title text not null,
  body text not null default '',
  target_path text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index notifications_user_idx on public.notifications(user_id,created_at desc);
create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references auth.users(id) on delete cascade,
  target_type text not null check (target_type in ('profile','post','comment','message','organization','event','community')),
  target_id uuid not null,
  reason text not null,
  details text not null default '',
  status text not null default 'open' check (status in ('open','reviewing','actioned','dismissed')),
  created_at timestamptz not null default now(),
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz
);
create table public.media_assets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  storage_path text not null unique,
  media_type text not null,
  visibility text not null default 'private' check (visibility in ('private','public')),
  created_at timestamptz not null default now()
);
create table public.feature_flags (
  flag_key text primary key,
  enabled boolean not null default false,
  config jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- SECURITY DEFINER helpers are confined to a non-exposed schema with an empty search_path.
create or replace function private.has_role_for(p_user_id uuid,p_role_key text)
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.role_assignments ra where ra.user_id=p_user_id and ra.role_key=p_role_key and ra.status='active'); $$;
create or replace function private.has_role(p_role_key text)
returns boolean language sql stable security definer set search_path=''
as $$ select private.has_role_for((select auth.uid()),p_role_key); $$;
create or replace function private.is_admin()
returns boolean language sql stable security definer set search_path=''
as $$ select private.has_role('tfn_admin') or private.has_role('moderator'); $$;
create or replace function private.is_restricted_user(p_user_id uuid)
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.role_assignments ra where ra.user_id=p_user_id and ra.status='active' and ra.role_key<>'startup_enthusiast'); $$;
create or replace function private.is_org_admin(p_organization_id uuid)
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.organization_memberships m where m.organization_id=p_organization_id and m.user_id=(select auth.uid()) and m.status='active' and m.member_role in ('owner','admin')); $$;
create or replace function private.is_blocked(p_other_user_id uuid)
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.blocks b where (b.blocker_id=(select auth.uid()) and b.blocked_id=p_other_user_id) or (b.blocker_id=p_other_user_id and b.blocked_id=(select auth.uid()))); $$;
create or replace function private.is_connected(p_other_user_id uuid)
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.connections c where c.user_a=least((select auth.uid()),p_other_user_id) and c.user_b=greatest((select auth.uid()),p_other_user_id)); $$;
create or replace function private.is_conversation_participant(p_conversation_id uuid)
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.conversation_participants cp where cp.conversation_id=p_conversation_id and cp.user_id=(select auth.uid())); $$;
create or replace function private.is_community_manager(p_community_id uuid)
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.community_memberships cm where cm.community_id=p_community_id and cm.user_id=(select auth.uid()) and cm.member_role in ('owner','moderator') and cm.status='active'); $$;
create or replace function private.is_event_host(p_event_id uuid)
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.events e where e.id=p_event_id and (e.created_by=(select auth.uid()) or (e.organization_id is not null and private.is_org_admin(e.organization_id)))) or private.is_admin(); $$;
create or replace function private.is_opportunity_manager(p_opportunity_id uuid)
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.opportunities o where o.id=p_opportunity_id and (o.created_by=(select auth.uid()) or (o.organization_id is not null and private.is_org_admin(o.organization_id)))) or private.is_admin(); $$;
create or replace function private.is_dating_enabled(p_user_id uuid)
returns boolean language sql stable security definer set search_path=''
as $$ select exists(select 1 from public.dating_profiles dp where dp.user_id=p_user_id and dp.discoverable=true); $$;
create or replace function private.set_updated_at()
returns trigger language plpgsql set search_path=''
as $$ begin new.updated_at=now(); return new; end; $$;

create or replace function private.audit_review_state_change()
returns trigger language plpgsql security definer set search_path=''
as $$
declare
  v_column text := tg_argv[0];
  v_old_status text;
  v_new_status text;
begin
  v_old_status := to_jsonb(old)->>v_column;
  v_new_status := to_jsonb(new)->>v_column;
  if v_old_status is distinct from v_new_status then
    if not private.is_admin() then raise exception 'Only TFN administrators may change review status'; end if;
    insert into public.audit_events(actor_id,event_type,entity_type,entity_id,details)
    values ((select auth.uid()),'review_state_changed','review_state',new.id,jsonb_build_object('table',tg_table_name,'field',v_column,'from',v_old_status,'to',v_new_status));
  end if;
  return new;
end;
$$;
create or replace function private.add_org_creator_as_owner()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  if (select auth.uid()) is null or new.created_by <> (select auth.uid()) then
    raise exception 'Organization creator must be the authenticated member';
  end if;
  insert into public.organization_memberships(organization_id,user_id,member_role,status)
  values(new.id,new.created_by,'owner','active')
  on conflict (organization_id,user_id) do nothing;
  return new;
end;
$$;

create or replace function private.handle_new_auth_user()
returns trigger language plpgsql security definer set search_path=''
as $$
declare v_display_name text;
begin
  v_display_name := coalesce(nullif(new.raw_user_meta_data->>'display_name',''),nullif(split_part(coalesce(new.email,''),'@',1),''),'TFN member');
  insert into public.profiles(user_id,display_name) values(new.id,v_display_name) on conflict(user_id) do nothing;
  insert into public.role_assignments(user_id,role_key,status) values(new.id,'startup_enthusiast','active')
  on conflict (user_id,role_key,organization_id) do nothing;
  return new;
end;
$$;

create or replace function private.review_role_application(p_application_id uuid,p_decision text,p_review_note text default null)
returns void language plpgsql security definer set search_path=''
as $$
declare v_application public.role_applications%rowtype;
begin
  if (select auth.uid()) is null or not private.is_admin() then raise exception 'Administrator access required'; end if;
  if p_decision not in ('approved','rejected') then raise exception 'Invalid review decision'; end if;
  select * into v_application from public.role_applications where id=p_application_id for update;
  if not found or v_application.status<>'pending' then raise exception 'Application is not pending'; end if;
  if v_application.applicant_id=(select auth.uid()) then raise exception 'You cannot approve your own role application'; end if;
  update public.role_applications set status=p_decision,review_note=coalesce(p_review_note,''),reviewed_by=(select auth.uid()),reviewed_at=now() where id=p_application_id;
  if p_decision='approved' then
    insert into public.role_assignments(user_id,role_key,organization_id,status,granted_by)
    values(v_application.applicant_id,v_application.role_key,v_application.organization_id,'active',(select auth.uid()))
    on conflict (user_id,role_key,organization_id) do update set status='active',granted_by=(select auth.uid()),granted_at=now(),revoked_at=null;
  end if;
  insert into public.audit_events(actor_id,event_type,entity_type,entity_id,details)
  values((select auth.uid()),'role_application_'||p_decision,'role_application',p_application_id,jsonb_build_object('applicant_id',v_application.applicant_id,'role_key',v_application.role_key));
end;
$$;

create or replace function private.respond_connection_request(p_request_id uuid,p_decision text)
returns void language plpgsql security definer set search_path=''
as $$
declare v_request public.connection_requests%rowtype;
begin
  if (select auth.uid()) is null or p_decision not in ('accepted','declined','withdrawn') then raise exception 'Invalid request'; end if;
  select * into v_request from public.connection_requests where id=p_request_id for update;
  if not found or v_request.status<>'pending' then raise exception 'Request is not pending'; end if;
  if p_decision='withdrawn' then
    if v_request.sender_id<>(select auth.uid()) then raise exception 'Only the sender may withdraw'; end if;
  else
    if v_request.recipient_id<>(select auth.uid()) then raise exception 'Only the recipient may respond'; end if;
  end if;
  if private.is_blocked(case when v_request.sender_id=(select auth.uid()) then v_request.recipient_id else v_request.sender_id end) then raise exception 'This relationship is blocked'; end if;
  update public.connection_requests set status=p_decision,updated_at=now() where id=p_request_id;
  if p_decision='accepted' then
    insert into public.connections(user_a,user_b) values(least(v_request.sender_id,v_request.recipient_id),greatest(v_request.sender_id,v_request.recipient_id)) on conflict do nothing;
  end if;
end;
$$;

create or replace function private.register_event(p_event_id uuid)
returns text language plpgsql security definer set search_path=''
as $$
declare v_event public.events%rowtype; v_count integer;
begin
  if (select auth.uid()) is null then raise exception 'Sign-in required'; end if;
  select * into v_event from public.events where id=p_event_id for update;
  if not found or v_event.status<>'published' then raise exception 'Event is not available'; end if;
  if private.is_blocked(v_event.created_by) then raise exception 'This event is unavailable'; end if;
  if exists(select 1 from public.event_registrations r where r.event_id=p_event_id and r.user_id=(select auth.uid()) and r.status='registered') then return 'registered'; end if;
  select count(*) into v_count from public.event_registrations r where r.event_id=p_event_id and r.status='registered';
  if v_event.capacity is null or v_count<v_event.capacity then
    insert into public.event_registrations(event_id,user_id,status) values(p_event_id,(select auth.uid()),'registered')
    on conflict(event_id,user_id) do update set status='registered',registered_at=now();
    return 'registered';
  end if;
  insert into public.event_waitlist_entries(event_id,user_id) values(p_event_id,(select auth.uid())) on conflict do nothing;
  return 'waitlisted';
end;
$$;

create or replace function private.create_conversation(p_target_user_id uuid,p_context text)
returns uuid language plpgsql security definer set search_path=''
as $$
declare v_id uuid; v_user_id uuid := (select auth.uid());
begin
  if v_user_id is null or p_target_user_id is null or p_target_user_id=v_user_id then raise exception 'Invalid conversation participants'; end if;
  if p_context not in ('social','professional','dating') then raise exception 'Invalid conversation context'; end if;
  if private.is_blocked(p_target_user_id) then raise exception 'This member is unavailable'; end if;
  if (not private.is_restricted_user(v_user_id) and private.is_restricted_user(p_target_user_id))
     or (private.is_restricted_user(v_user_id) and not private.is_restricted_user(p_target_user_id)) then
    raise exception 'Direct messaging across the open and restricted role boundary is not allowed';
  end if;
  if p_context='dating' then
    if not private.is_dating_enabled(v_user_id) or not private.is_dating_enabled(p_target_user_id)
       or not exists(select 1 from public.matches m where m.user_a=least(v_user_id,p_target_user_id) and m.user_b=greatest(v_user_id,p_target_user_id)) then
      raise exception 'A mutual Dating match is required';
    end if;
  elsif not private.is_connected(p_target_user_id) then
    raise exception 'An accepted connection is required';
  end if;
  insert into public.conversations(context,created_by) values(p_context,v_user_id) returning id into v_id;
  insert into public.conversation_participants(conversation_id,user_id) values(v_id,v_user_id),(v_id,p_target_user_id);
  return v_id;
end;
$$;

create or replace function private.express_dating_interest(p_target_user_id uuid)
returns uuid language plpgsql security definer set search_path=''
as $$
declare v_user_id uuid := (select auth.uid()); v_match_id uuid;
begin
  if v_user_id is null or p_target_user_id is null or v_user_id=p_target_user_id then raise exception 'Invalid Dating interest'; end if;
  if private.is_blocked(p_target_user_id) or not private.is_dating_enabled(v_user_id) or not private.is_dating_enabled(p_target_user_id) then raise exception 'Dating is unavailable for this profile'; end if;
  insert into public.dating_interests(sender_id,recipient_id) values(v_user_id,p_target_user_id) on conflict do nothing;
  if exists(select 1 from public.dating_interests di where di.sender_id=p_target_user_id and di.recipient_id=v_user_id) then
    insert into public.matches(user_a,user_b) values(least(v_user_id,p_target_user_id),greatest(v_user_id,p_target_user_id))
    on conflict(user_a,user_b) do update set created_at=now() returning id into v_match_id;
    insert into public.audit_events(actor_id,event_type,entity_type,entity_id,details)
    values(v_user_id,'dating_match_created','match',v_match_id,'{}'::jsonb);
  end if;
  return v_match_id;
end;
$$;

create or replace function private.request_context_transfer(p_conversation_id uuid,p_requested_context text)
returns uuid language plpgsql security definer set search_path=''
as $$
declare v_recipient uuid; v_current text; v_request_id uuid;
begin
  if not private.is_conversation_participant(p_conversation_id) then raise exception 'Conversation access denied'; end if;
  if p_requested_context not in ('social','professional') then raise exception 'Unsupported destination context'; end if;
  select c.context into v_current from public.conversations c where c.id=p_conversation_id;
  if v_current=p_requested_context then raise exception 'Conversation already uses this context'; end if;
  select cp.user_id into v_recipient from public.conversation_participants cp
  where cp.conversation_id=p_conversation_id and cp.user_id<>(select auth.uid()) order by cp.joined_at limit 1;
  if v_recipient is null then raise exception 'A one-to-one conversation is required'; end if;
  insert into public.conversation_context_requests(conversation_id,requester_id,recipient_id,requested_context)
  values(p_conversation_id,(select auth.uid()),v_recipient,p_requested_context) returning id into v_request_id;
  return v_request_id;
end;
$$;

create or replace function private.respond_context_transfer(p_request_id uuid,p_accept boolean)
returns void language plpgsql security definer set search_path=''
as $$
declare v_request public.conversation_context_requests%rowtype;
begin
  select * into v_request from public.conversation_context_requests where id=p_request_id for update;
  if not found or v_request.status<>'pending' then raise exception 'Transfer request is not pending'; end if;
  if v_request.recipient_id<>(select auth.uid()) then raise exception 'Only the other participant may respond'; end if;
  if p_accept then
    if private.is_blocked(v_request.requester_id) then raise exception 'This relationship is blocked'; end if;
    update public.conversations set context=v_request.requested_context,updated_at=now() where id=v_request.conversation_id;
    update public.conversation_context_requests set status='accepted',decided_at=now() where id=p_request_id;
    insert into public.audit_events(actor_id,event_type,entity_type,entity_id,details)
    values((select auth.uid()),'conversation_context_transferred','conversation',v_request.conversation_id,jsonb_build_object('from_request',p_request_id,'to_context',v_request.requested_context));
  else
    update public.conversation_context_requests set status='rejected',decided_at=now() where id=p_request_id;
  end if;
end;
$$;

-- Safe public RPC wrappers are SECURITY INVOKER; privileged checks remain private.
create or replace function public.review_role_application(p_application_id uuid,p_decision text,p_review_note text default null)
returns void language sql security invoker set search_path='' as $$ select private.review_role_application(p_application_id,p_decision,p_review_note); $$;
create or replace function public.respond_connection_request(p_request_id uuid,p_decision text)
returns void language sql security invoker set search_path='' as $$ select private.respond_connection_request(p_request_id,p_decision); $$;
create or replace function public.register_event(p_event_id uuid)
returns text language sql security invoker set search_path='' as $$ select private.register_event(p_event_id); $$;
create or replace function public.create_conversation(p_target_user_id uuid,p_context text)
returns uuid language sql security invoker set search_path='' as $$ select private.create_conversation(p_target_user_id,p_context); $$;
create or replace function public.express_dating_interest(p_target_user_id uuid)
returns uuid language sql security invoker set search_path='' as $$ select private.express_dating_interest(p_target_user_id); $$;
create or replace function public.request_context_transfer(p_conversation_id uuid,p_requested_context text)
returns uuid language sql security invoker set search_path='' as $$ select private.request_context_transfer(p_conversation_id,p_requested_context); $$;
create or replace function public.respond_context_transfer(p_request_id uuid,p_accept boolean)
returns void language sql security invoker set search_path='' as $$ select private.respond_context_transfer(p_request_id,p_accept); $$;

revoke all on function private.handle_new_auth_user() from public,anon,authenticated;
drop trigger if exists on_auth_user_created_tfn_main on auth.users;
create trigger on_auth_user_created_tfn_main after insert on auth.users for each row execute function private.handle_new_auth_user();

create trigger organizations_add_creator_owner after insert on public.organizations for each row execute function private.add_org_creator_as_owner();
create trigger organizations_review_state_audit before update on public.organizations for each row execute function private.audit_review_state_change('verification_status');
create trigger communities_review_state_audit before update on public.communities for each row execute function private.audit_review_state_change('status');
create trigger events_review_state_audit before update on public.events for each row execute function private.audit_review_state_change('status');
create trigger opportunities_review_state_audit before update on public.opportunities for each row execute function private.audit_review_state_change('status');
create trigger profiles_updated_at before update on public.profiles for each row execute function private.set_updated_at();
create trigger organizations_updated_at before update on public.organizations for each row execute function private.set_updated_at();
create trigger posts_updated_at before update on public.posts for each row execute function private.set_updated_at();
create trigger communities_updated_at before update on public.communities for each row execute function private.set_updated_at();
create trigger events_updated_at before update on public.events for each row execute function private.set_updated_at();
create trigger opportunities_updated_at before update on public.opportunities for each row execute function private.set_updated_at();
create trigger conversations_updated_at before update on public.conversations for each row execute function private.set_updated_at();
create trigger dating_profiles_updated_at before update on public.dating_profiles for each row execute function private.set_updated_at();

-- Enable RLS on every table before granting client access.
alter table public.role_types enable row level security;
alter table public.profiles enable row level security;
alter table public.organizations enable row level security;
alter table public.organization_memberships enable row level security;
alter table public.role_applications enable row level security;
alter table public.role_assignments enable row level security;
alter table public.audit_events enable row level security;
alter table public.follows enable row level security;
alter table public.connection_requests enable row level security;
alter table public.connections enable row level security;
alter table public.blocks enable row level security;
alter table public.posts enable row level security;
alter table public.post_comments enable row level security;
alter table public.post_reactions enable row level security;
alter table public.communities enable row level security;
alter table public.community_memberships enable row level security;
alter table public.events enable row level security;
alter table public.event_registrations enable row level security;
alter table public.event_waitlist_entries enable row level security;
alter table public.event_checkins enable row level security;
alter table public.opportunities enable row level security;
alter table public.opportunity_applications enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_participants enable row level security;
alter table public.messages enable row level security;
alter table public.conversation_context_requests enable row level security;
alter table public.dating_profiles enable row level security;
alter table public.dating_interests enable row level security;
alter table public.matches enable row level security;
alter table public.notifications enable row level security;
alter table public.reports enable row level security;
alter table public.media_assets enable row level security;
alter table public.feature_flags enable row level security;

revoke all on all tables in schema public from anon,authenticated;
grant select on public.role_types to authenticated;
grant select,update on public.profiles to authenticated;
grant select,insert on public.organizations to authenticated;
grant update(name,slug,organization_type,website,description,visibility,verification_status,verification_evidence) on public.organizations to authenticated;
grant select,insert,delete on public.organization_memberships to authenticated;
grant update(status) on public.organization_memberships to authenticated;
grant select,insert on public.role_applications to authenticated;
grant select on public.role_assignments to authenticated;
grant select on public.audit_events to authenticated;
grant select,insert,delete on public.follows to authenticated;
grant select,insert on public.connection_requests to authenticated;
grant select on public.connections to authenticated;
grant select,insert,delete on public.blocks to authenticated;
grant select,insert,update,delete on public.posts to authenticated;
grant select,insert,update,delete on public.post_comments to authenticated;
grant select,insert,delete on public.post_reactions to authenticated;
grant select,insert,update on public.communities to authenticated;
grant select,insert,delete on public.community_memberships to authenticated;
grant select,insert,update on public.events to authenticated;
grant select on public.event_registrations,public.event_waitlist_entries,public.event_checkins to authenticated;
grant select,insert,update on public.opportunities to authenticated;
grant select,insert on public.opportunity_applications to authenticated;
grant select on public.conversations,public.conversation_participants to authenticated;
grant select,insert on public.messages to authenticated;
grant select on public.conversation_context_requests to authenticated;
grant select,insert,update on public.dating_profiles to authenticated;
grant select on public.dating_interests,public.matches to authenticated;
grant select,update on public.notifications to authenticated;
grant select,insert,update on public.reports to authenticated;
grant select,insert,delete on public.media_assets to authenticated;
grant select on public.feature_flags to authenticated;

create policy role_types_read on public.role_types for select to authenticated using (true);
create policy profiles_read on public.profiles for select to authenticated
using (user_id=(select auth.uid()) or (not (select private.is_blocked(user_id)) and (
  visibility in ('public','members') or (visibility='connections' and (select private.is_connected(user_id)))
)));
create policy profiles_update_self on public.profiles for update to authenticated
using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));

create policy organizations_read on public.organizations for select to authenticated
using (verification_status='verified' or created_by=(select auth.uid()) or (select private.is_org_admin(id)) or (select private.is_admin()));
create policy organizations_create_pending on public.organizations for insert to authenticated
with check (created_by=(select auth.uid()) and verification_status='pending');
create policy organizations_update_admin on public.organizations for update to authenticated
using ((select private.is_org_admin(id)) or (select private.is_admin()))
with check ((select private.is_org_admin(id)) or (select private.is_admin()));
create policy organization_memberships_read on public.organization_memberships for select to authenticated
using (user_id=(select auth.uid()) or (select private.is_org_admin(organization_id)) or (select private.is_admin()));
create policy organization_memberships_invite on public.organization_memberships for insert to authenticated
with check ((select private.is_org_admin(organization_id)) and member_role='member' and status='invited');
create policy organization_memberships_accept on public.organization_memberships for update to authenticated
using (user_id=(select auth.uid()) and member_role='member' and status='invited')
with check (user_id=(select auth.uid()) and member_role='member' and status='active');
create policy organization_memberships_remove on public.organization_memberships for delete to authenticated
using (((select private.is_org_admin(organization_id)) and member_role <> 'owner')
  or (user_id=(select auth.uid()) and member_role='member'));

create policy role_applications_read on public.role_applications for select to authenticated
using (applicant_id=(select auth.uid()) or (select private.is_admin()));
create policy role_applications_create on public.role_applications for insert to authenticated
with check (applicant_id=(select auth.uid()) and status='pending' and role_key not in ('startup_enthusiast','tfn_admin','moderator'));
create policy role_assignments_read on public.role_assignments for select to authenticated
using (user_id=(select auth.uid()) or (select private.is_admin()));
create policy audit_events_admin_read on public.audit_events for select to authenticated
using ((select private.is_admin()));

create policy follows_read on public.follows for select to authenticated
using (follower_id=(select auth.uid()) or followed_id=(select auth.uid()));
create policy follows_create on public.follows for insert to authenticated
with check (follower_id=(select auth.uid()) and followed_id<>(select auth.uid()) and not (select private.is_blocked(followed_id)));
create policy follows_remove on public.follows for delete to authenticated using (follower_id=(select auth.uid()));
create policy connection_requests_read on public.connection_requests for select to authenticated
using (sender_id=(select auth.uid()) or recipient_id=(select auth.uid()));
create policy connection_requests_create on public.connection_requests for insert to authenticated
with check (
  sender_id=(select auth.uid()) and status='pending' and recipient_id<>(select auth.uid())
  and not (select private.is_blocked(recipient_id))
  and not ((not (select private.is_restricted_user(sender_id)) and (select private.is_restricted_user(recipient_id)))
    or ((select private.is_restricted_user(sender_id)) and not (select private.is_restricted_user(recipient_id))))
);
create policy connections_read on public.connections for select to authenticated
using (user_a=(select auth.uid()) or user_b=(select auth.uid()));
create policy blocks_read on public.blocks for select to authenticated using (blocker_id=(select auth.uid()));
create policy blocks_create on public.blocks for insert to authenticated
with check (blocker_id=(select auth.uid()) and blocked_id<>(select auth.uid()));
create policy blocks_remove on public.blocks for delete to authenticated using (blocker_id=(select auth.uid()));

create policy posts_read on public.posts for select to authenticated
using (
  author_id=(select auth.uid())
  or (status='published' and not (select private.is_blocked(author_id)) and (
    visibility in ('public','members')
    or (visibility='connections' and (select private.is_connected(author_id)))
    or (visibility='role' and required_role_key is not null and (select private.has_role(required_role_key)))
  ))
  or (select private.is_admin())
);
create policy posts_create on public.posts for insert to authenticated
with check (author_id=(select auth.uid()) and status in ('draft','published')
  and (visibility<>'role' or (required_role_key is not null and (select private.has_role(required_role_key)))));
create policy posts_update_own on public.posts for update to authenticated
using (author_id=(select auth.uid()) or (select private.is_admin()))
with check (author_id=(select auth.uid()) or (select private.is_admin()));
create policy posts_delete_own on public.posts for delete to authenticated
using (author_id=(select auth.uid()) or (select private.is_admin()));
create policy post_comments_read on public.post_comments for select to authenticated
using (exists(select 1 from public.posts p where p.id=post_id));
create policy post_comments_create on public.post_comments for insert to authenticated
with check (author_id=(select auth.uid()) and exists(select 1 from public.posts p where p.id=post_id));
create policy post_comments_update_own on public.post_comments for update to authenticated
using (author_id=(select auth.uid())) with check (author_id=(select auth.uid()));
create policy post_comments_delete_own on public.post_comments for delete to authenticated
using (author_id=(select auth.uid()) or (select private.is_admin()));
create policy post_reactions_read on public.post_reactions for select to authenticated
using (exists(select 1 from public.posts p where p.id=post_id));
create policy post_reactions_create on public.post_reactions for insert to authenticated
with check (user_id=(select auth.uid()) and exists(select 1 from public.posts p where p.id=post_id));
create policy post_reactions_remove on public.post_reactions for delete to authenticated
using (user_id=(select auth.uid()));

create policy communities_read on public.communities for select to authenticated
using ((status='published' and visibility='public') or created_by=(select auth.uid()) or (select private.is_community_manager(id)) or (select private.is_admin()));
create policy communities_create on public.communities for insert to authenticated
with check (created_by=(select auth.uid()) and status in ('draft','pending_review'));
create policy communities_update on public.communities for update to authenticated
using (created_by=(select auth.uid()) or (select private.is_community_manager(id)) or (select private.is_admin()))
with check (created_by=(select auth.uid()) or (select private.is_community_manager(id)) or (select private.is_admin()));
create policy community_memberships_read on public.community_memberships for select to authenticated
using (user_id=(select auth.uid()) or (select private.is_community_manager(community_id)) or (select private.is_admin()));
create policy community_memberships_join on public.community_memberships for insert to authenticated
with check (user_id=(select auth.uid()) and member_role='member' and status='active'
  and exists(select 1 from public.communities c where c.id=community_id and c.status='published' and c.visibility='public'));
create policy community_memberships_leave on public.community_memberships for delete to authenticated
using (user_id=(select auth.uid()) or (select private.is_community_manager(community_id)) or (select private.is_admin()));

create policy events_read on public.events for select to authenticated
using (created_by=(select auth.uid()) or (select private.is_event_host(id)) or (status='published' and visibility in ('public','members')));
create policy events_create on public.events for insert to authenticated
with check (created_by=(select auth.uid()) and status in ('draft','pending_review')
  and (organization_id is null or (select private.is_org_admin(organization_id)))
  and (
    (select private.has_role('founder')) or (select private.has_role('incubator_accelerator'))
    or (select private.has_role('e_cell')) or (select private.has_role('organization')) or (select private.is_admin())
  )
);
create policy events_update on public.events for update to authenticated
using ((select private.is_event_host(id))) with check ((select private.is_event_host(id)));
create policy event_registrations_read on public.event_registrations for select to authenticated
using (user_id=(select auth.uid()) or (select private.is_event_host(event_id)));
create policy event_waitlist_read on public.event_waitlist_entries for select to authenticated
using (user_id=(select auth.uid()) or (select private.is_event_host(event_id)));
create policy event_checkins_read on public.event_checkins for select to authenticated
using (user_id=(select auth.uid()) or (select private.is_event_host(event_id)));

create policy opportunities_read on public.opportunities for select to authenticated
using (created_by=(select auth.uid()) or (select private.is_opportunity_manager(id)) or (status='published' and (
  visibility in ('public','members') or (visibility='role' and required_role_key is not null and (select private.has_role(required_role_key))
))));
create policy opportunities_create on public.opportunities for insert to authenticated
with check (created_by=(select auth.uid()) and status in ('draft','pending_review')
  and (organization_id is null or (select private.is_org_admin(organization_id)))
  and (
    (select private.has_role('founder')) or (select private.has_role('investor_vc'))
    or (select private.has_role('incubator_accelerator')) or (select private.has_role('organization'))
    or (select private.has_role('professional_service_provider')) or (select private.is_admin())
  )
);
create policy opportunities_update on public.opportunities for update to authenticated
using ((select private.is_opportunity_manager(id))) with check ((select private.is_opportunity_manager(id)));
create policy opportunity_applications_read on public.opportunity_applications for select to authenticated
using (applicant_id=(select auth.uid()) or (select private.is_opportunity_manager(opportunity_id)));
create policy opportunity_applications_create on public.opportunity_applications for insert to authenticated
with check (applicant_id=(select auth.uid()) and exists(select 1 from public.opportunities o where o.id=opportunity_id and o.status='published'));

create policy conversations_read on public.conversations for select to authenticated
using ((select private.is_conversation_participant(id)));
create policy conversation_participants_read on public.conversation_participants for select to authenticated
using ((select private.is_conversation_participant(conversation_id)));
create policy messages_read on public.messages for select to authenticated
using ((select private.is_conversation_participant(conversation_id)));
create policy messages_create on public.messages for insert to authenticated
with check (sender_id=(select auth.uid()) and (select private.is_conversation_participant(conversation_id))
  and not exists(select 1 from public.conversation_participants cp where cp.conversation_id=messages.conversation_id
    and cp.user_id<>(select auth.uid()) and (select private.is_blocked(cp.user_id))));
create policy context_requests_read on public.conversation_context_requests for select to authenticated
using (requester_id=(select auth.uid()) or recipient_id=(select auth.uid()));

create policy dating_profiles_read on public.dating_profiles for select to authenticated
using (user_id=(select auth.uid()) or (discoverable=true and not (select private.is_blocked(user_id))));
create policy dating_profiles_insert on public.dating_profiles for insert to authenticated
with check (user_id=(select auth.uid()));
create policy dating_profiles_update on public.dating_profiles for update to authenticated
using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
create policy dating_interests_read on public.dating_interests for select to authenticated
using (sender_id=(select auth.uid()) or recipient_id=(select auth.uid()));
create policy matches_read on public.matches for select to authenticated
using (user_a=(select auth.uid()) or user_b=(select auth.uid()));

create policy notifications_read on public.notifications for select to authenticated
using (user_id=(select auth.uid()));
create policy notifications_update on public.notifications for update to authenticated
using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));
create policy reports_read on public.reports for select to authenticated
using (reporter_id=(select auth.uid()) or (select private.is_admin()));
create policy reports_create on public.reports for insert to authenticated
with check (reporter_id=(select auth.uid()) and status='open');
create policy reports_admin_update on public.reports for update to authenticated
using ((select private.is_admin())) with check ((select private.is_admin()));
create policy media_assets_read on public.media_assets for select to authenticated
using (owner_id=(select auth.uid()) or visibility='public');
create policy media_assets_create on public.media_assets for insert to authenticated
with check (owner_id=(select auth.uid()));
create policy media_assets_delete on public.media_assets for delete to authenticated
using (owner_id=(select auth.uid()));
create policy feature_flags_read on public.feature_flags for select to authenticated
using (enabled=true or (select private.is_admin()));

-- Every public SECURITY DEFINER helper is deliberately avoided. Client RPCs are invoker wrappers.
revoke all on all functions in schema private from public,anon,authenticated;
grant execute on function private.has_role(text) to authenticated;
grant execute on function private.is_admin() to authenticated;
grant execute on function private.is_restricted_user(uuid) to authenticated;
grant execute on function private.is_org_admin(uuid) to authenticated;
grant execute on function private.is_blocked(uuid) to authenticated;
grant execute on function private.is_connected(uuid) to authenticated;
grant execute on function private.is_conversation_participant(uuid) to authenticated;
grant execute on function private.is_community_manager(uuid) to authenticated;
grant execute on function private.is_event_host(uuid) to authenticated;
grant execute on function private.is_opportunity_manager(uuid) to authenticated;
grant execute on function private.is_dating_enabled(uuid) to authenticated;
grant execute on function private.review_role_application(uuid,text,text) to authenticated;
grant execute on function private.respond_connection_request(uuid,text) to authenticated;
grant execute on function private.register_event(uuid) to authenticated;
grant execute on function private.create_conversation(uuid,text) to authenticated;
grant execute on function private.express_dating_interest(uuid) to authenticated;
grant execute on function private.request_context_transfer(uuid,text) to authenticated;
grant execute on function private.respond_context_transfer(uuid,boolean) to authenticated;
revoke all on function public.review_role_application(uuid,text,text) from public,anon;
revoke all on function public.respond_connection_request(uuid,text) from public,anon;
revoke all on function public.register_event(uuid) from public,anon;
revoke all on function public.create_conversation(uuid,text) from public,anon;
revoke all on function public.express_dating_interest(uuid) from public,anon;
revoke all on function public.request_context_transfer(uuid,text) from public,anon;
revoke all on function public.respond_context_transfer(uuid,boolean) from public,anon;
grant execute on function public.review_role_application(uuid,text,text) to authenticated;
grant execute on function public.respond_connection_request(uuid,text) to authenticated;
grant execute on function public.register_event(uuid) to authenticated;
grant execute on function public.create_conversation(uuid,text) to authenticated;
grant execute on function public.express_dating_interest(uuid) to authenticated;
grant execute on function public.request_context_transfer(uuid,text) to authenticated;
grant execute on function public.respond_context_transfer(uuid,boolean) to authenticated;


-- Additional live-workspace migrations applied to the dedicated TFN Main project.
-- A safe discovery RPC returns only visible profiles plus a non-identifying role
-- boundary flag, allowing the browser to hide actions that the RLS policies reject.

create or replace function private.discoverable_profiles()
returns table (
  user_id uuid,
  handle text,
  display_name text,
  headline text,
  about text,
  location text,
  company text,
  website text,
  visibility text,
  is_restricted boolean
)
language sql
stable
security definer
set search_path=''
as $$
  select
    p.user_id,
    p.handle,
    p.display_name,
    p.headline,
    p.about,
    p.location,
    p.company,
    p.website,
    p.visibility,
    exists (
      select 1
      from public.role_assignments ra
      where ra.user_id=p.user_id
        and ra.status='active'
        and ra.role_key<>'startup_enthusiast'
    ) as is_restricted
  from public.profiles p
  where auth.uid() is not null
    and (
      p.user_id=auth.uid()
      or (
        not private.is_blocked(p.user_id)
        and (
          p.visibility in ('public','members')
          or (p.visibility='connections' and private.is_connected(p.user_id))
        )
      )
    );
$$;

revoke all on function private.discoverable_profiles() from public,anon,authenticated;
grant execute on function private.discoverable_profiles() to authenticated;

create or replace function public.discoverable_profiles()
returns table (
  user_id uuid,
  handle text,
  display_name text,
  headline text,
  about text,
  location text,
  company text,
  website text,
  visibility text,
  is_restricted boolean
)
language sql
stable
set search_path=''
as $$
  select * from private.discoverable_profiles();
$$;

revoke all on function public.discoverable_profiles() from public,anon;
grant execute on function public.discoverable_profiles() to authenticated;

-- Cancellation is a single, scoped RPC for registrations and waitlist entries.
create or replace function private.cancel_event_registration(p_event_id uuid)
returns text
language plpgsql
security definer
set search_path=''
as $$
begin
  if (select auth.uid()) is null then raise exception 'Sign-in required'; end if;
  delete from public.event_registrations
  where event_id=p_event_id and user_id=(select auth.uid()) and status='registered';
  if found then return 'cancelled'; end if;
  delete from public.event_waitlist_entries
  where event_id=p_event_id and user_id=(select auth.uid());
  if found then return 'removed_from_waitlist'; end if;
  return 'not_registered';
end;
$$;

create or replace function public.cancel_event_registration(p_event_id uuid)
returns text
language sql
security invoker
set search_path=''
as $$
  select private.cancel_event_registration(p_event_id);
$$;

revoke all on function private.cancel_event_registration(uuid) from public,anon,authenticated;
grant execute on function private.cancel_event_registration(uuid) to authenticated;
revoke all on function public.cancel_event_registration(uuid) from public,anon;
grant execute on function public.cancel_event_registration(uuid) to authenticated;


-- E-Cell requests must reference a TFN-verified institution. This is enforced
-- by PostgreSQL even when a client bypasses the browser onboarding form.
create or replace function private.validate_e_cell_role_application()
returns trigger
language plpgsql
security definer
set search_path=''
as $$
declare v_verification_status text;
begin
  if new.role_key='e_cell' then
    if new.organization_id is null or new.evidence='{}'::jsonb then
      raise exception 'E-Cell applications require an institution and supporting evidence';
    end if;
    select o.verification_status into v_verification_status
    from public.organizations o
    where o.id=new.organization_id;
    if v_verification_status is distinct from 'verified' then
      raise exception 'E-Cell applications require a TFN-verified institution';
    end if;
  end if;
  return new;
end;
$$;

revoke all on function private.validate_e_cell_role_application() from public,anon,authenticated;

drop trigger if exists role_applications_validate_e_cell on public.role_applications;
create trigger role_applications_validate_e_cell
before insert or update of role_key,organization_id,evidence
on public.role_applications
for each row execute function private.validate_e_cell_role_application();

-- Live notifications, member preferences, moderation and Launchpad.
create table if not exists public.notification_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  connection_updates boolean not null default true,
  event_updates boolean not null default true,
  opportunity_updates boolean not null default true,
  community_updates boolean not null default true,
  email_digest boolean not null default false,
  updated_at timestamptz not null default now()
);
alter table public.notification_preferences enable row level security;
grant select,insert,update on public.notification_preferences to authenticated;
create policy notification_preferences_read_self on public.notification_preferences for select to authenticated using (user_id=(select auth.uid()));
create policy notification_preferences_insert_self on public.notification_preferences for insert to authenticated with check (user_id=(select auth.uid()));
create policy notification_preferences_update_self on public.notification_preferences for update to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));

create or replace function private.notify_connection_request()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  if tg_op='INSERT' then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(new.recipient_id,'connection_request','New connection request','Someone wants to connect with you.','connect');
  elsif old.status='pending' and new.status in ('accepted','declined') then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(new.sender_id,'connection_response',
      case when new.status='accepted' then 'Connection request accepted' else 'Connection request declined' end,
      case when new.status='accepted' then 'Your connection is now active.' else 'Your connection request was declined.' end,
      'connect');
  end if;
  return new;
end;
$$;
revoke all on function private.notify_connection_request() from public,anon,authenticated;
drop trigger if exists connection_request_notifications on public.connection_requests;
create trigger connection_request_notifications after insert or update of status on public.connection_requests
for each row execute function private.notify_connection_request();

create or replace function private.notify_post_comment()
returns trigger language plpgsql security definer set search_path=''
as $$
declare v_author uuid;
begin
  select author_id into v_author from public.posts where id=new.post_id;
  if v_author is not null and v_author<>new.author_id then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(v_author,'post_comment','New comment on your post','Someone commented on a post you shared.','social');
  end if;
  return new;
end;
$$;
revoke all on function private.notify_post_comment() from public,anon,authenticated;
drop trigger if exists post_comment_notifications on public.post_comments;
create trigger post_comment_notifications after insert on public.post_comments
for each row execute function private.notify_post_comment();

create or replace function private.notify_post_reaction()
returns trigger language plpgsql security definer set search_path=''
as $$
declare v_author uuid;
begin
  select author_id into v_author from public.posts where id=new.post_id;
  if v_author is not null and v_author<>new.user_id then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(v_author,'post_reaction','Someone appreciated your post','Your post received a new appreciation.','social');
  end if;
  return new;
end;
$$;
revoke all on function private.notify_post_reaction() from public,anon,authenticated;
drop trigger if exists post_reaction_notifications on public.post_reactions;
create trigger post_reaction_notifications after insert on public.post_reactions
for each row execute function private.notify_post_reaction();

create or replace function private.notify_new_message()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  insert into public.notifications(user_id,kind,title,body,target_path)
  select cp.user_id,'new_message','New message','You received a new message.','messages'
  from public.conversation_participants cp
  where cp.conversation_id=new.conversation_id and cp.user_id<>new.sender_id;
  return new;
end;
$$;
revoke all on function private.notify_new_message() from public,anon,authenticated;
drop trigger if exists message_notifications on public.messages;
create trigger message_notifications after insert on public.messages
for each row execute function private.notify_new_message();

create or replace function private.review_report(p_report_id uuid,p_status text)
returns void language plpgsql security definer set search_path=''
as $$
declare v_actor uuid := (select auth.uid());
begin
  if v_actor is null or not private.is_admin() then
    raise exception 'Only TFN Admin or an approved moderator can review reports';
  end if;
  if p_status not in ('reviewing','actioned','dismissed') then raise exception 'Invalid report status'; end if;
  update public.reports set status=p_status,reviewed_by=v_actor,reviewed_at=now()
  where id=p_report_id and status in ('open','reviewing');
  if not found then raise exception 'Report not found or already closed'; end if;
  insert into public.audit_events(actor_id,event_type,entity_type,entity_id,details)
  values(v_actor,'report_reviewed','report',p_report_id,jsonb_build_object('status',p_status));
end;
$$;
revoke all on function private.review_report(uuid,text) from public,anon;
grant execute on function private.review_report(uuid,text) to authenticated;
create or replace function public.review_report(p_report_id uuid,p_status text)
returns void language sql security invoker set search_path=''
as $$ select private.review_report(p_report_id,p_status); $$;
revoke all on function public.review_report(uuid,text) from public,anon;
grant execute on function public.review_report(uuid,text) to authenticated;

create table if not exists public.startup_listings (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users(id) on delete cascade,
  listing_type text not null default 'startup' check (listing_type in ('startup','product')),
  name text not null check (char_length(name) between 2 and 120),
  description text not null check (char_length(description) between 10 and 3000),
  category text not null default '',
  stage text not null default '',
  location text not null default '',
  website text not null default '',
  status text not null default 'pending_review' check (status in ('draft','pending_review','published','closed','removed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists startup_listings_feed_idx on public.startup_listings(status,created_at desc);
alter table public.startup_listings enable row level security;
grant select,insert,update on public.startup_listings to authenticated;
create policy startup_listings_read on public.startup_listings for select to authenticated
using (created_by=(select auth.uid()) or status='published' or (select private.is_admin()));
create policy startup_listings_create on public.startup_listings for insert to authenticated
with check (created_by=(select auth.uid()) and status in ('draft','pending_review'));
create policy startup_listings_update on public.startup_listings for update to authenticated
using ((select private.is_admin()) or (created_by=(select auth.uid()) and status in ('draft','pending_review')))
with check ((select private.is_admin()) or (created_by=(select auth.uid()) and status in ('draft','pending_review')));
drop trigger if exists startup_listings_updated_at on public.startup_listings;
create trigger startup_listings_updated_at before update on public.startup_listings
for each row execute function private.set_updated_at();

create or replace function private.audit_startup_listing_status()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  if old.status is distinct from new.status then
    insert into public.audit_events(actor_id,event_type,entity_type,entity_id,details)
    values((select auth.uid()),'startup_listing_reviewed','startup_listing',new.id,jsonb_build_object('from',old.status,'to',new.status));
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(new.created_by,'startup_listing_status',
      case when new.status='published' then 'Your Launchpad listing is live' else 'Your Launchpad listing was reviewed' end,
      case when new.status='published' then 'Your startup or product is now visible in TFN Launchpad.' else 'Your listing status is now '||new.status||'.' end,
      'launchpad');
  end if;
  return new;
end;
$$;
revoke all on function private.audit_startup_listing_status() from public,anon,authenticated;
drop trigger if exists startup_listing_status_audit on public.startup_listings;
create trigger startup_listing_status_audit after update of status on public.startup_listings
for each row execute function private.audit_startup_listing_status();

-- Notification delivery respects the member's category preferences.
create or replace function private.notification_preference_enabled(p_user_id uuid,p_channel text)
returns boolean language sql stable security definer set search_path=''
as $$
  select case p_channel
    when 'connections' then coalesce((select connection_updates from public.notification_preferences where user_id=p_user_id),true)
    when 'events' then coalesce((select event_updates from public.notification_preferences where user_id=p_user_id),true)
    when 'opportunities' then coalesce((select opportunity_updates from public.notification_preferences where user_id=p_user_id),true)
    when 'community' then coalesce((select community_updates from public.notification_preferences where user_id=p_user_id),true)
    else true
  end;
$$;
revoke all on function private.notification_preference_enabled(uuid,text) from public,anon,authenticated;

create or replace function private.notify_connection_request()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  if tg_op='INSERT' and private.notification_preference_enabled(new.recipient_id,'connections') then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(new.recipient_id,'connection_request','New connection request','Someone wants to connect with you.','connect');
  elsif tg_op='UPDATE' and old.status='pending' and new.status in ('accepted','declined')
    and private.notification_preference_enabled(new.sender_id,'connections') then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(new.sender_id,'connection_response',
      case when new.status='accepted' then 'Connection request accepted' else 'Connection request declined' end,
      case when new.status='accepted' then 'Your connection is now active.' else 'Your connection request was declined.' end,
      'connect');
  end if;
  return new;
end;
$$;

create or replace function private.notify_post_comment()
returns trigger language plpgsql security definer set search_path=''
as $$
declare v_author uuid;
begin
  select author_id into v_author from public.posts where id=new.post_id;
  if v_author is not null and v_author<>new.author_id
    and private.notification_preference_enabled(v_author,'community') then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(v_author,'post_comment','New comment on your post','Someone commented on a post you shared.','social');
  end if;
  return new;
end;
$$;

create or replace function private.notify_post_reaction()
returns trigger language plpgsql security definer set search_path=''
as $$
declare v_author uuid;
begin
  select author_id into v_author from public.posts where id=new.post_id;
  if v_author is not null and v_author<>new.user_id
    and private.notification_preference_enabled(v_author,'community') then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(v_author,'post_reaction','Someone appreciated your post','Your post received a new appreciation.','social');
  end if;
  return new;
end;
$$;

create or replace function private.notify_new_message()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  insert into public.notifications(user_id,kind,title,body,target_path)
  select cp.user_id,'new_message','New message','You received a new message.','messages'
  from public.conversation_participants cp
  where cp.conversation_id=new.conversation_id and cp.user_id<>new.sender_id
    and private.notification_preference_enabled(cp.user_id,'connections');
  return new;
end;
$$;

create or replace function private.notify_event_registration()
returns trigger language plpgsql security definer set search_path=''
as $$
declare v_host uuid; v_title text;
begin
  select created_by,title into v_host,v_title from public.events where id=new.event_id;
  if tg_op='INSERT' and new.status='registered' then
    if private.notification_preference_enabled(new.user_id,'events') then
      insert into public.notifications(user_id,kind,title,body,target_path)
      values(new.user_id,'event_registration','You are registered',coalesce(v_title,'Your event registration')||' is confirmed.','events');
    end if;
    if v_host is not null and v_host<>new.user_id and private.notification_preference_enabled(v_host,'events') then
      insert into public.notifications(user_id,kind,title,body,target_path)
      values(v_host,'event_attendee','New event registration','A member registered for '||coalesce(v_title,'your event')||'.','events');
    end if;
  elsif tg_op='UPDATE' and old.status is distinct from new.status
    and private.notification_preference_enabled(new.user_id,'events') then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(new.user_id,'event_registration_update','Event registration updated',
      coalesce(v_title,'Your event registration')||' is now '||new.status||'.','events');
  end if;
  return new;
end;
$$;
drop trigger if exists event_registration_notifications on public.event_registrations;
create trigger event_registration_notifications after insert or update of status on public.event_registrations
for each row execute function private.notify_event_registration();

create or replace function private.notify_event_waitlist()
returns trigger language plpgsql security definer set search_path=''
as $$
declare v_title text;
begin
  select title into v_title from public.events where id=new.event_id;
  if private.notification_preference_enabled(new.user_id,'events') then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(new.user_id,'event_waitlist','Added to the event waitlist',
      coalesce(v_title,'The event')||' is full. You are on the waitlist.','events');
  end if;
  return new;
end;
$$;
drop trigger if exists event_waitlist_notifications on public.event_waitlist_entries;
create trigger event_waitlist_notifications after insert on public.event_waitlist_entries
for each row execute function private.notify_event_waitlist();

create or replace function private.notify_opportunity_application()
returns trigger language plpgsql security definer set search_path=''
as $$
declare v_owner uuid; v_title text;
begin
  select created_by,title into v_owner,v_title from public.opportunities where id=new.opportunity_id;
  if tg_op='INSERT' then
    if v_owner is not null and v_owner<>new.applicant_id
      and private.notification_preference_enabled(v_owner,'opportunities') then
      insert into public.notifications(user_id,kind,title,body,target_path)
      values(v_owner,'opportunity_application','New opportunity application',
        'A member applied to '||coalesce(v_title,'your opportunity')||'.','opportunities');
    end if;
    if private.notification_preference_enabled(new.applicant_id,'opportunities') then
      insert into public.notifications(user_id,kind,title,body,target_path)
      values(new.applicant_id,'application_submitted','Application submitted',
        'Your application to '||coalesce(v_title,'the opportunity')||' has been received.','opportunities');
    end if;
  elsif tg_op='UPDATE' and old.status is distinct from new.status
    and private.notification_preference_enabled(new.applicant_id,'opportunities') then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(new.applicant_id,'application_status','Application status updated',
      coalesce(v_title,'Your opportunity application')||' is now '||new.status||'.','opportunities');
  end if;
  return new;
end;
$$;
drop trigger if exists opportunity_application_notifications on public.opportunity_applications;
create trigger opportunity_application_notifications after insert or update of status on public.opportunity_applications
for each row execute function private.notify_opportunity_application();

create or replace function private.notify_community_join()
returns trigger language plpgsql security definer set search_path=''
as $$
declare v_owner uuid; v_name text;
begin
  select created_by,name into v_owner,v_name from public.communities where id=new.community_id;
  if new.status='active' and v_owner is not null and v_owner<>new.user_id
    and private.notification_preference_enabled(v_owner,'community') then
    insert into public.notifications(user_id,kind,title,body,target_path)
    values(v_owner,'community_join','New community member',
      'A member joined '||coalesce(v_name,'your community')||'.','communities');
  end if;
  return new;
end;
$$;
drop trigger if exists community_membership_notifications on public.community_memberships;
create trigger community_membership_notifications after insert on public.community_memberships
for each row execute function private.notify_community_join();

create or replace function private.audit_startup_listing_status()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  if old.status is distinct from new.status then
    insert into public.audit_events(actor_id,event_type,entity_type,entity_id,details)
    values((select auth.uid()),'startup_listing_reviewed','startup_listing',new.id,jsonb_build_object('from',old.status,'to',new.status));
    if private.notification_preference_enabled(new.created_by,'community') then
      insert into public.notifications(user_id,kind,title,body,target_path)
      values(new.created_by,'startup_listing_status',
        case when new.status='published' then 'Your Launchpad listing is live' else 'Your Launchpad listing was reviewed' end,
        case when new.status='published' then 'Your startup or product is now visible in TFN Launchpad.' else 'Your listing status is now '||new.status||'.' end,
        'launchpad');
    end if;
  end if;
  return new;
end;
$$;
