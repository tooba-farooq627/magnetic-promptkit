'use client'

import { PromptCreator } from '@/components/library/prompt-creator'
import { PromptGrid } from '@/components/library/prompt-grid'
import { usePrompts } from '@/hooks/library/use-prompts'

export default function LibraryPage() {
  const { prompts, loading, addPrompt, removePrompt } = usePrompts()

  return (
    <div className="h-[calc(100vh-56px)] flex">
      {/* Left panel - creator */}
      <div className="w-[380px] shrink-0 border-r border-white/[0.06] p-6 overflow-y-auto">
        <PromptCreator onSave={addPrompt} />
      </div>

      {/* Right panel - library grid */}
      <div className="flex-1 p-6 overflow-hidden flex flex-col">
        <div className="mb-4">
          <h1 className="text-white/90 font-semibold text-base">Prompt Library</h1>
          <p className="text-white/30 text-xs mt-0.5">All saved prompts from your team</p>
        </div>
        <div className="flex-1 overflow-hidden">
          <PromptGrid
            prompts={prompts}
            loading={loading}
            onDelete={removePrompt}
          />
        </div>
      </div>
    </div>
  )
}