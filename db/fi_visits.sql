-- 浮空群島：教室累計人次（匿名計數器）
-- 用途：GitHub Pages 上的 island.html 每次有人進入某間教室，就把該場次、該教室的計數加 1；地圖與教室顯示累計人次。
-- 不存任何個資：只有場次代碼、教室代碼、次數、最後更新時間。沒有 IP、沒有使用者 id、沒有逐筆紀錄。
-- 容量有上限：計數表一個場次最多 8 列；只接受 fi_events 白名單裡的場次，新場次要先在 fi_events 加一列。
-- 存取方式：兩張表都開 RLS、沒有任何 policy，anon / authenticated 沒有表權限；
--           只能透過 fi_record_visit（加 1）與 fi_visit_counts（讀數字）兩個 SECURITY DEFINER 函式。
-- 已知限制：沒有速率限制，有心人可以重複呼叫把數字灌高（但不會讓資料量變大）。

begin;

create table public.fi_events (
  event text primary key check (event ~ '^[a-z0-9-]{1,40}$'),
  note text
);
comment on table public.fi_events is '浮空群島可記錄人次的場次白名單。沒有 RLS policy，只有 fi_ 開頭的 SECURITY DEFINER 函式碰得到';

create table public.fi_visit_totals (
  event text not null references public.fi_events (event) on delete cascade,
  island text not null check (island in ('forest','crystal','workshop','factory','treasury','observatory','farm','portal')),
  visits bigint not null default 0,
  updated_at timestamptz not null default now(),
  primary key (event, island)
);
comment on table public.fi_visit_totals is '浮空群島各場次各教室累計人次。匿名計數，不存逐筆紀錄；沒有 RLS policy，只有 fi_ 開頭的 SECURITY DEFINER 函式碰得到';

alter table public.fi_events enable row level security;
alter table public.fi_visit_totals enable row level security;
revoke all on table public.fi_events from anon, authenticated, public;
revoke all on table public.fi_visit_totals from anon, authenticated, public;

insert into public.fi_events (event, note) values
  ('ws-1215', '行政數位轉化工作坊（12/15 中南場、12/16 北東場）'),
  ('liujia-1209', '高中優質化AI數位雲端推動實務－增能工作坊（12/9 六家高中）');

-- 進入教室：計數加 1。場次不在白名單時什麼都不做；教室代碼不合法時由 check 擋下。
create function public.fi_record_visit(p_event text, p_island text)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.fi_visit_totals as t (event, island, visits)
  select p_event, p_island, 1
  where exists (select 1 from public.fi_events e where e.event = p_event)
  on conflict (event, island) do update set visits = t.visits + 1, updated_at = now();
$$;

-- 取某場次各教室的累計人次
create function public.fi_visit_counts(p_event text)
returns table (island text, visits bigint)
language sql
stable
security definer
set search_path = ''
as $$
  select t.island, t.visits from public.fi_visit_totals t where t.event = p_event;
$$;

revoke all on function public.fi_record_visit(text, text) from public;
revoke all on function public.fi_visit_counts(text) from public;
grant execute on function public.fi_record_visit(text, text) to anon, authenticated;
grant execute on function public.fi_visit_counts(text) to anon, authenticated;

commit;
