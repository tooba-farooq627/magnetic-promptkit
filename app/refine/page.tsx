'use client'

import { RefineForm } from '@/components/refine/refine-form'
import { ResultPanel } from '@/components/refine/result-panel'
import { useRefine } from '@/hooks/refine/use-refine'
import { ModelTarget } from '@/types'

export default function RefinePage() {
  const { refine, loading, result, error, retryAfter } = useRefine()

  const handleRefine = (prompt: string, model: ModelTarget) => {
    refine(prompt, model)
  }

  return (
    <div className="h-[calc(100vh-56px)] flex">
      {/* Left panel - input */}
      <div className="w-[420px] shrink-0 border-r border-white/[0.06] p-6 overflow-y-auto">
        <RefineForm onRefine={handleRefine} loading={loading} />
      </div>

      {/* Right panel - result */}
      <div className="flex-1 p-6 flex flex-col overflow-hidden">
        <div className="mb-4">
          <h1 className="text-white/90 font-semibold text-base">Refined Output</h1>
          <p className="text-white/30 text-xs mt-0.5">Model-optimized prompt ready to use</p>
        </div>
        <ResultPanel
          result={result}
          error={error}
          retryAfter={retryAfter}
          loading={loading}
        />
      </div>
    </div>
  )
}