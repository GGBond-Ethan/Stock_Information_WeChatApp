# A股热点题材与全球市场事件日历小程序

一个面向中国 A 股投资者的信息聚合 MVP，用于展示热点题材、政策新闻摘要、全球市场事件日历、详情分析和收藏。

> 免责声明：本产品仅用于信息整理、学习和研究，不构成任何投资建议。所有市场信息需以官方公告和交易所披露为准。用户应独立判断并自行承担投资风险。

## 当前版本

- 原生微信小程序：WXML、WXSS、JavaScript。
- Mock 数据模式：不抓取付费、登录、反爬或版权风险平台。
- 本地收藏：使用 `wx.setStorageSync`。
- 预留 Supabase 表结构和 Next.js 管理后台。

## 目录结构

```text
.
├── app.js
├── app.json
├── app.wxss
├── components
│   ├── calendar-grid
│   ├── empty-state
│   ├── impact-badge
│   ├── market-card
│   ├── navigation-bar
│   ├── sector-filter
│   └── sentiment-tag
├── data
│   ├── mockEvents.js
│   └── mockTopics.js
├── pages
│   ├── calendar
│   ├── event-detail
│   ├── index
│   ├── profile
│   ├── topic-detail
│   └── topics
├── services
│   ├── eventService.js
│   ├── favoriteService.js
│   ├── mockService.js
│   └── topicService.js
├── supabase
│   └── schema.sql
├── admin
└── docs
```

## 小程序运行

1. 打开微信开发者工具。
2. 导入当前目录：`/Users/superpigman/Desktop/Inf_Wc`。
3. 编译运行。
4. 依次检查：首页、题材、日历、我的。

## 功能清单

- 首页：今日热点、今日事件、高影响信息、快速入口。
- 热点题材：搜索、题材筛选、影响级别筛选。
- 热点详情：影响分析、关联题材、关联股票、收藏、复制来源链接。
- 事件日历：月份切换、今日定位、日期事件标记、事件列表。
- 事件详情：市场范围、影响方向、收藏、假提醒。
- 我的：收藏列表、数据说明、免责声明。

## 数据流

```text
pages 页面
  ↓
services API 抽象
  ↓
data Mock 数据

后续可替换为：
services API 抽象
  ↓
Supabase REST / Edge Functions
  ↓
PostgreSQL
```

## Supabase

建表 SQL 位于 `supabase/schema.sql`，包含：

- `hot_topics`
- `market_events`
- `user_favorites`
- `data_sources`

已包含基础 RLS 策略和少量 Mock 插入语句。

## 管理后台

`admin` 目录是 Next.js 管理后台骨架，用于后续手动录入热点和事件。

```bash
cd admin
npm install
npm run dev
```

需要配置：

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

## 后续开发建议

1. 将 `services/mockService.js` 替换为 Supabase 请求。
2. 给管理后台增加登录和表单提交。
3. 增加数据审核状态：草稿、已发布、已归档。
4. 增加微信订阅消息，实现真正的事件提醒。
5. 初始化 Git 并按功能拆分提交。

更多说明见：

- `docs/deployment.md`
- `docs/learning-roadmap.md`
- `docs/interview-guide.md`
