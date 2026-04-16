'use client'

import { useState, useEffect, useCallback } from 'react'
import { Prompt } from '@/types'

export function usePrompts() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPrompts = useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/prompts')
      if (!res.ok) throw new Error('Failed to fetch')
      const data = await res.json()
      setPrompts(data)
    } catch {
      setError('Failed to load prompts')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPrompts()
  }, [fetchPrompts])

  const addPrompt = useCallback(async (params: {
    prompt_text: string
    media_url?: string
    media_type?: 'image' | 'video'
    tags?: string[]
    created_by?: string
  }): Promise<Prompt | null> => {
    // Optimistic: create a fake entry instantly
    const optimistic: Prompt = {
      id: `optimistic-${Date.now()}`,
      title: params.prompt_text.split(' ').slice(0, 6).join(' '),
      prompt_text: params.prompt_text,
      media_url: params.media_url ?? null,
      media_type: params.media_type ?? null,
      tags: params.tags ?? [],
      created_by: params.created_by ?? 'team',
      created_at: new Date().toISOString(),
    }
    setPrompts(prev => [optimistic, ...prev])

    try {
      const res = await fetch('/api/prompts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      })
      if (!res.ok) throw new Error('Failed to save')
      const saved: Prompt = await res.json()
      // Replace optimistic with real
      setPrompts(prev => prev.map(p => (p.id === optimistic.id ? saved : p)))
      return saved
    } catch {
      // Rollback
      setPrompts(prev => prev.filter(p => p.id !== optimistic.id))
      return null
    }
  }, [])

  const removePrompt = useCallback(async (id: string) => {
    // Optimistic remove
    setPrompts(prev => prev.filter(p => p.id !== id))
    try {
      const res = await fetch(`/api/prompts/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete')
    } catch {
      // Rollback - refetch
      fetchPrompts()
    }
  }, [fetchPrompts])

  return { prompts, loading, error, addPrompt, removePrompt, refetch: fetchPrompts }
}