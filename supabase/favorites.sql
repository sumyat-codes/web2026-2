-- Creates only PAWLY's account-owned favorites table and access rules.
create table if not exists public.favorites (
    user_id uuid not null references auth.users(id) on delete cascade,
    product_id text not null,
    product_name text not null,
    price numeric(10, 2) not null default 0 check (price >= 0),
    image_url text,
    created_at timestamptz not null default now(),
    primary key (user_id, product_id)
);

alter table public.favorites enable row level security;

drop policy if exists "Users manage their own favorites" on public.favorites;
create policy "Users manage their own favorites" on public.favorites
    for all to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

grant usage on schema public to authenticated;
grant select, insert, update, delete on public.favorites to authenticated;

-- Make the new table visible to Supabase's REST API schema cache immediately.
notify pgrst, 'reload schema';
