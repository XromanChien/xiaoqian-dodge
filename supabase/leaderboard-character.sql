-- Run in Supabase SQL Editor after leaderboard.sql.
-- Keep existing rows and RPCs so public builds can continue to read and submit.
begin;

alter table public.coin_runs
  add column if not exists character_id text
  constraint coin_runs_character_id_check
  check (character_id in ('xiaoqian', 'kaka', 'laifu'));

create or replace function public.submit_coin_run_v2(
  p_run_id uuid, p_player_name text, p_coins integer, p_character_id text
)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if p_run_id is null or p_player_name is null
     or char_length(btrim(p_player_name)) not between 1 and 20
     or p_player_name ~ '[[:cntrl:]<>]' or p_coins is null
     or p_coins not between 0 and 1000000 or p_character_id is null
     or p_character_id not in ('xiaoqian', 'kaka', 'laifu') then
    raise exception 'Invalid submission' using errcode = '22023';
  end if;
  insert into public.coin_runs(run_id, player_name, coins, character_id)
  values (p_run_id, btrim(p_player_name), p_coins, p_character_id)
  on conflict (run_id) do nothing;
end;
$$;

create or replace function public.get_coin_leaderboard_v2()
returns table(rank bigint, player_name text, coins integer, character_id text)
language sql stable security definer set search_path = '' as $$
  select rank() over (order by c.coins desc), c.player_name, c.coins, c.character_id
  from public.coin_runs c
  order by c.coins desc, c.created_at, c.run_id
  limit 50;
$$;

revoke all on function public.submit_coin_run_v2(uuid, text, integer, text) from public, anon, authenticated;
revoke all on function public.get_coin_leaderboard_v2() from public, anon, authenticated;
grant execute on function public.submit_coin_run_v2(uuid, text, integer, text) to anon;
grant execute on function public.get_coin_leaderboard_v2() to anon;

commit;
