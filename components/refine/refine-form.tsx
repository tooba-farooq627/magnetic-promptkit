'use client'

import { useState } from 'react'
import { Sparkles, Loader2 } from 'lucide-react'
import { ModelTarget } from '@/types'
import { ModelSelector } from './model-selector'
import { cn } from '@/lib/utils'

interface RefineFormProps {
  onRefine: (prompt: string, model: ModelTarget) => void
  loading: boolean
}

export function RefineForm({ onRefine, loading }: RefineFormProps) {
  const [prompt, setPrompt] = useState('')
  const [model, setModel] = useState<ModelTarget>('kling')

  const handleSubmit = () => {
    if (prompt.trim().length < 3 || loading) return
    onRefine(prompt.trim(), model)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="text-white/90 font-semibold text-base">Lazy Prompt</h2>
        <p className="text-white/30 text-xs mt-0.5">Type rough. Get refined. ⌘+Enter to go.</p>
      </div>

      <textarea
        value={prompt}
        onChange={e => setPrompt(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="e.g. a girl walking in rain, sad vibes, tokyo street"
        rows={6}
        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white/80 text-sm placeholder-white/20 resize-none focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.05] transition-all leading-relaxed"
      />

      <ModelSelector value={model} onChange={setModel} />

      <button
        onClick={handleSubmit}
        disabled={prompt.trim().length < 3 || loading}
        className={cn(
          'w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200',
          prompt.trim().length >= 3 && !loading
            ? 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/20'
            : 'bg-white/[0.04] text-white/20 cursor-not-allowed border border-white/[0.06]'
        )}
      >
        {loading ? (
          <>
            <Loader2 size={15} className="animate-spin" />
            Refining...
          </>
        ) : (
          <>
            <Sparkles size={15} />
            Refine Prompt
          </>
        )}
      </button>
    </div>
  )
}