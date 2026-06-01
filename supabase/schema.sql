create extension if not exists "pgcrypto";

create table if not exists public.hot_topics (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text not null,
  source text not null,
  source_url text,
  published_at timestamptz not null,
  category text not null,
  related_sectors text[] not null default '{}',
  related_stocks text[] not null default '{}',
  sentiment text not null check (sentiment in ('正面', '谨慎', '中性', '不确定')),
  impact_level text not null check (impact_level in ('高', '中', '低')),
  market text not null default '本地资讯',
  tags text[] not null default '{}',
  interpretation text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.market_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  event_date date not null,
  event_time time,
  event_type text not null,
  market_scope text[] not null default '{}',
  impact_level text not null check (impact_level in ('高', '中', '低')),
  sentiment text not null check (sentiment in ('正面', '谨慎', '中性', '不确定')),
  related_sectors text[] not null default '{}',
  related_stocks text[] not null default '{}',
  source text,
  source_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  item_type text not null check (item_type in ('topic', 'event')),
  item_id uuid not null,
  created_at timestamptz not null default now(),
  unique (user_id, item_type, item_id)
);

create table if not exists public.data_sources (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  source_type text not null,
  url text,
  status text not null default 'manual' check (status in ('manual', 'active', 'paused', 'disabled')),
  description text,
  created_at timestamptz not null default now()
);

create index if not exists hot_topics_published_at_idx on public.hot_topics (published_at desc);
create index if not exists hot_topics_category_idx on public.hot_topics (category);
create index if not exists market_events_event_date_idx on public.market_events (event_date);
create index if not exists user_favorites_user_id_idx on public.user_favorites (user_id);

alter table public.hot_topics enable row level security;
alter table public.market_events enable row level security;
alter table public.user_favorites enable row level security;
alter table public.data_sources enable row level security;

create policy "public can read hot topics"
  on public.hot_topics for select
  using (true);

create policy "public can read market events"
  on public.market_events for select
  using (true);

create policy "public can read active data sources"
  on public.data_sources for select
  using (status in ('manual', 'active'));

create policy "users can read own favorites"
  on public.user_favorites for select
  using (auth.uid() = user_id);

create policy "users can insert own favorites"
  on public.user_favorites for insert
  with check (auth.uid() = user_id);

create policy "users can delete own favorites"
  on public.user_favorites for delete
  using (auth.uid() = user_id);

insert into public.hot_topics (
  title, summary, source, source_url, published_at, category,
  related_sectors, related_stocks, sentiment, impact_level, market, tags, interpretation
) values
(
  '算力产业链景气度持续提升',
  '多地智算中心建设提速，AI训练和推理需求带动服务器、光模块、液冷方向活跃。',
  '公开政策与产业资料整理',
  'https://www.ndrc.gov.cn/xwdt/',
  '2026-05-30 09:20:00+08',
  '算力',
  array['算力', 'AI', '光模块', '液冷'],
  array['中际旭创', '工业富联', '浪潮信息'],
  '正面',
  '高',
  '本地资讯',
  array['政策', '产业趋势', '高影响'],
  '若后续有订单或政策细则落地，算力基础设施链条可能继续获得外部关注。'
),
(
  '低空经济试点继续扩围',
  '地方低空经济规划频繁发布，通航基础设施、无人机运营和空管系统被重点提及。',
  '地方公开信息整理',
  'https://www.ndrc.gov.cn/xwdt/',
  '2026-05-30 11:05:00+08',
  '低空经济',
  array['低空经济', '无人机', '通航'],
  array['中信海直', '宗申动力', '莱斯信息'],
  '正面',
  '高',
  '本地资讯',
  array['政策', '新质生产力'],
  '政策预期强，但商业化兑现节奏仍需观察试点城市订单和监管规则。'
);

insert into public.market_events (
  title, description, event_date, event_time, event_type, market_scope,
  impact_level, sentiment, related_sectors, related_stocks, source, source_url
) values
(
  '人工智能行业大会',
  '关注大模型应用、算力基础设施和数据要素商业化进展。',
  '2026-05-30',
  '09:30',
  '行业大会',
  array['本地资讯', '区域资讯'],
  '中',
  '正面',
  array['AI', '算力', '数据要素'],
  array['科大讯飞', '金山办公', '商汤-W'],
  '行业会议公开日程',
  'https://www.ndrc.gov.cn/xwdt/'
),
(
  '美国 CPI 数据公布',
  '通胀数据会影响降息预期，并通过海外汇率指标和海外利率指标影响全球资讯。',
  '2026-06-11',
  '20:30',
  '宏观数据',
  array['海外资讯', '全球'],
  '高',
  '不确定',
  array['贵金属', '出口链'],
  array['黄金主题产品', '海外科技产品'],
  '公开经济日历整理',
  'https://www.bls.gov/cpi/'
);
