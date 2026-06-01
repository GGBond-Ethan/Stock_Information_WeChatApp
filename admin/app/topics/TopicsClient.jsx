'use client'

import { useEffect, useState } from 'react'

const emptyTopic = {
  title: '',
  summary: '',
  source: '',
  source_url: '',
  published_at: '',
  category: '',
  related_sectors: '',
  related_stocks: '',
  sentiment: '中性',
  impact_level: '中',
  market: '本地资讯',
  tags: '',
  interpretation: ''
}

export default function TopicsClient() {
  const [form, setForm] = useState(emptyTopic)
  const [items, setItems] = useState([])
  const [message, setMessage] = useState('')

  async function loadItems() {
    const response = await fetch('/api/topics')
    const result = await response.json()
    setItems(result.data || [])
  }

  useEffect(() => {
    loadItems()
  }, [])

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function submit() {
    const payload = {
      ...form,
      related_sectors: form.related_sectors.split(',').map(item => item.trim()).filter(Boolean),
      related_stocks: form.related_stocks.split(',').map(item => item.trim()).filter(Boolean),
      tags: form.tags.split(',').map(item => item.trim()).filter(Boolean)
    }

    const response = await fetch('/api/topics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    setMessage(response.ok ? '热点已保存' : '保存失败，请检查 Supabase 配置')
    if (response.ok) {
      setForm(emptyTopic)
      loadItems()
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-slate-100">
      <section className="mx-auto max-w-5xl">
        <h1 className="text-2xl font-bold">热点题材录入</h1>
        <div className="mt-6 grid gap-4 rounded border border-slate-800 bg-slate-900 p-5">
          {Object.keys(emptyTopic).map(key => (
            <label key={key} className="grid gap-2 text-sm">
              <span className="text-slate-400">{key}</span>
              <input
                className="rounded border border-slate-700 bg-slate-950 p-3 text-slate-100"
                name={key}
                value={form[key]}
                onChange={updateField}
                placeholder={key}
              />
            </label>
          ))}
          <button className="rounded bg-amber-400 px-4 py-3 font-semibold text-slate-950" type="button" onClick={submit}>
            保存热点
          </button>
          {message && <p className="text-sm text-cyan-300">{message}</p>}
        </div>

        <h2 className="mt-8 text-xl font-semibold">热点列表</h2>
        <div className="mt-4 grid gap-3">
          {items.map(item => (
            <article key={item.id} className="rounded border border-slate-800 bg-slate-900 p-4">
              <h3 className="font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{item.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
