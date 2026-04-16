import { NextRequest, NextResponse } from 'next/server'
import { refinePrompt } from '@/lib/gemini'
import { checkRateLimit } from '@/lib/rate-limit'
import { ModelTarget, RefineResult } from '@/types'

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ??
    req.headers.get('x-real-ip') ??
    '127.0.0.1'

  const rateCheck = await checkRateLimit(ip)
  if (!rateCheck.allowed) {
    return NextResponse.json(
      { error: rateCheck.reason },
      {
        status: 429,
        headers: { 'Retry-After': String(rateCheck.retryAfter ?? 60) },
      }
    )
  }

  try {
    const body = await req.json()
    const { prompt, model } = body as { prompt: string; model: ModelTarget }

    if (!prompt || !model) {
      return NextResponse.json(
        { error: 'prompt and model are required' },
        { status: 400 }
      )
    }

    const refined = await refinePrompt(prompt, model)

    const result: RefineResult = { refined, model }
    return NextResponse.json(result)
  } catch (err) {
    console.error('[/api/refine]', err)
    return NextResponse.json({ error: 'Refinement failed' }, { status: 500 })
  }
}
