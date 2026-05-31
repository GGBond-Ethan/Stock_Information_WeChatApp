import { NextResponse } from 'next/server'
import { createSupabaseAdmin } from '../../../../lib/supabaseAdmin'

export async function PATCH(request, { params }) {
  const body = await request.json()
  const supabase = createSupabaseAdmin()
  const { data, error } = await supabase
    .from('market_events')
    .update(body)
    .eq('id', params.id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ data })
}

export async function DELETE(_request, { params }) {
  const supabase = createSupabaseAdmin()
  const { error } = await supabase
    .from('market_events')
    .delete()
    .eq('id', params.id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}
