'use client'

import { useState, useCallback } from 'react'
import { ModelTarget, RefineResult } from '@/types'

export function useRefine() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<RefineResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [retryAfter, setRetryAfter] = useState<number | null>(null)

  const refine = useCallback(async (prompt: string, model: ModelTarget) => {
    setLoading(true)
    setError(null)
    setResult(null)
    setRetryAfter(null)

    try {
      const res = await fetch('/api/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, model }),
      })

      if (res.status === 429) {
        const retryHeader = res.headers.get('Retry-After')
        setRetryAfter(retryHeader ? parseInt(retryHeader) : 60)
        const data = await res.json()
        setError(data.error || 'Rate limit exceeded')
        return
      }

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || 'Refinement failed')
      }

      const data: RefineResult = await res.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setResult(null)
    setError(null)
    setRetryAfter(null)
  }, [])

  return { refine, loading, result, error, retryAfter, reset }
}