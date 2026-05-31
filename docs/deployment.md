# 部署教程

## 微信小程序

1. 用微信开发者工具打开项目根目录。
2. 确认 `project.config.json` 中的 `appid` 是你的测试或正式 AppID。
3. 点击编译，检查首页、题材、日历、我的四个 Tab。
4. MVP 默认使用本地 Mock 数据，不需要配置服务器域名。
5. 接 Supabase 后，需要在微信公众平台配置合法 request 域名。

## Supabase

1. 创建 Supabase 项目。
2. 打开 SQL Editor。
3. 执行 `supabase/schema.sql`。
4. 在 Project Settings 中复制 Project URL 和 anon key。
5. 后续可在小程序 service 层增加 Supabase REST 请求封装。

## Vercel 管理后台

1. 进入 `admin` 目录。
2. 安装依赖：`npm install`。
3. 本地启动：`npm run dev`。
4. 在 Vercel 新建项目，Root Directory 选择 `admin`。
5. 配置环境变量：

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

上线前建议增加管理员登录，不要把 service role key 暴露到客户端组件。

## GitHub 提交

```bash
git init
git add .
git commit -m "feat: build market calendar miniprogram mvp"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
