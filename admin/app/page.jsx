export default function AdminHome() {
  return (
    <main className="min-h-screen bg-slate-950 p-8 text-slate-100">
      <section className="mx-auto max-w-5xl">
        <p className="text-sm text-cyan-300">INFO CALENDAR ADMIN</p>
        <h1 className="mt-3 text-3xl font-bold">本地资讯热点与全球事件管理后台</h1>
        <p className="mt-4 text-slate-400">
          用于手动录入热点题材、重要事件和数据来源。第一版保持简单 CRUD，后续接入登录、审核流和合法数据源同步。
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {['热点题材录入', '事件日历录入', '数据源管理'].map(item => (
            <div key={item} className="rounded border border-slate-800 bg-slate-900 p-5">
              <h2 className="font-semibold">{item}</h2>
              <p className="mt-2 text-sm text-slate-500">连接 Supabase 表后即可启用。</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
