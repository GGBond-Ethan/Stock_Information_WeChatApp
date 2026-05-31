import { NextResponse } from 'next/server'
import { createSupabaseAdmin } from '../../../lib/supabaseAdmin'

export async function GET() {
  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('hot_topics')
    .select('*')
    .order('published_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}

export async function POST(request) {
  const body = await request.json()
  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('hot_topics')
    .insert(body)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data }, { status: 201 })
}
