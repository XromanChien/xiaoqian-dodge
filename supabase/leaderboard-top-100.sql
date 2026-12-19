begin;
create or replace function public.get_coin_leaderboard()
returns table(rank bigint, player_name text, coins integer)
language sql stable security definer set search_path = '' as $$
  select rank() over (order by c.coins desc), c.player_name, c.coins
  from public.coin_runs c
  order by c.coins desc, c.created_at, c.run_id limit 100;
$$;
create or replace function public.get_coin_leaderboard_v2()
returns table(rank bigint, player_name text, coins integer, character_id text)
language sql stable security definer set search_path = '' as $$
  select rank() over (order by c.coins desc), c.player_name, c.coins, c.character_id
  from public.coin_runs c
  order by c.coins desc, c.created_at, c.run_id limit 100;
$$;
commit;
