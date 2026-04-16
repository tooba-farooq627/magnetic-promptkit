'use client'

import { ModelTarget } from '@/types'
import { MODELS } from '@/constants/models'
import { cn } from '@/lib/utils'

interface ModelSelectorProps {
  value: ModelTarget
  onChange: (model: ModelTarget) => void
}

export function ModelSelector({ value, onChange }: ModelSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-white/40 text-xs font-medium uppercase tracking-wider">
        Target Model
      </label>
      <div className="grid grid-cols-3 gap-2">
        {MODELS.map(model => (
          <button
            key={model.id}
            onClick={() => onChange(model.id)}
            className={cn(
              'flex flex-col items-start gap-1 px-4 py-3 rounded-xl border text-left transition-all duration-150',
              value === model.id
                ? 'bg-violet-600/20 border-violet-500/40 text-white'
                : 'bg-white/[0.03] border-white/[0.07] text-white/50 hover:bg-white/[0.06] hover:text-white/70'
            )}
          >
            <span className="text-sm font-semibold">{model.label}</span>
            <span className="text-xs text-white/30 leading-tight">{model.description}</span>
          </button>
        ))}
      </div>
    </div>
  )
}