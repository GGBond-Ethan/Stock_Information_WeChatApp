# 管理后台设计

这是后续部署到 Vercel 的 Next.js 管理后台骨架，用于手动录入热点题材和市场事件。

## 页面

- `/`：数据概览。
- `/topics`：热点题材列表与录入。
- `/events`：市场事件列表与录入。

## 环境变量

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

MVP 开发期可以先用 Supabase anon key 测试读取；写入建议通过服务端 Route Handler 使用 service role key，并在上线前增加管理员登录。
