'use client'

import { Sparkles, AlertCircle, Clock } from 'lucide-react'
import { RefineResult } from '@/types'
import { CopyButton } from '@/components/shared/copy-button'
import { MODELS } from '@/constants/models'
import { cn } from '@/lib/utils'

interface ResultPanelProps {
  result: RefineResult | null
  error: string | null
  retryAfter: number | null
  loading: boolean
}

export function ResultPanel({ result, error, retryAfter, loading }: ResultPanelProps) {
  const modelLabel = result ? MODELS.find(m => m.id === result.model)?.label : null

  if (loading) {
    return (
      <div className="flex-1 flex flex-col gap-3">
        <div className="h-5 w-32 rounded-lg bg-white/[0.06] animate-shimmer bg-gradient-to-r from-white/[0.04] via-white/[0.08] to-white/[0.04] bg-[length:200%_100%]" />
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-4 rounded-lg bg-white/[0.04] animate-shimmer bg-gradient-to-r from-white/[0.03] via-white/[0.07] to-white/[0.03] bg-[length:200%_100%]"
            style={{ width: `${75 + Math.random() * 25}%`, animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center p-8">
        <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center">
          <AlertCircle size={18} className="text-red-400" />
        </div>
        <div>
          <p className="text-white/60 text-sm font-medium">{error}</p>
          {retryAfter && (
            <p className="text-white/25 text-xs mt-1 flex items-center justify-center gap-1">
              <Clock size={11} />
              Try again in {retryAfter}s
            </p>
          )}
        </div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-8">
        <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/15 flex items-center justify-center">
          <Sparkles size={20} className="text-violet-400/60" />
        </div>
        <div>
          <p className="text-white/30 text-sm">Your refined prompt will appear here</p>
          <p className="text-white/15 text-xs mt-1">Type a rough idea and select a model to start</p>
        </div>
        <div className="flex flex-col gap-2 w-full max-w-xs">
          {['a girl walking in rain sad', 'epic battle scene sunset', 'cozy coffee shop morning'].map(ex => (
            <div key={ex} className="px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.05] text-white/20 text-xs text-left">
              "{ex}"
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col gap-4 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-white/50 text-sm font-medium">Refined for</span>
          <span className={cn(
            'px-2.5 py-0.5 rounded-md text-xs font-semibold border',
            'bg-violet-500/15 text-violet-300 border-violet-500/25'
          )}>
            {modelLabel}
          </span>
        </div>
        <CopyButton text={result.refined} size="md" />
      </div>

      <div className="flex-1 bg-white/[0.03] border border-white/[0.08] rounded-xl p-5">
        <p className="text-white/75 text-sm leading-relaxed whitespace-pre-wrap">{result.refined}</p>
      </div>

      <p className="text-white/20 text-xs text-center">
        Copy the prompt above and use it directly in {modelLabel}
      </p>
    </div>
  )
}