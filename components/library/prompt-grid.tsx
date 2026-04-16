'use client'

import { useState, useMemo } from 'react'
import { Prompt } from '@/types'
import { PromptCard } from './prompt-card'
import { PromptDetailModal } from './prompt-detail-modal'
import { SearchBar } from './search-bar'
import { Loader2, Inbox } from 'lucide-react'

interface PromptGridProps {
  prompts: Prompt[]
  loading: boolean
  onDelete: (id: string) => void
}

export function PromptGrid({ prompts, loading, onDelete }: PromptGridProps) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<'all' | 'image' | 'video' | 'text'>('all')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const filtered = useMemo(() => {
    let result = prompts

    if (filter === 'image') result = result.filter(p => p.media_type === 'image')
    else if (filter === 'video') result = result.filter(p => p.media_type === 'video')
    else if (filter === 'text') result = result.filter(p => !p.media_url)

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        p =>
          p.prompt_text.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.tags?.some(t => t.toLowerCase().includes(q)) ||
          p.created_by?.toLowerCase().includes(q)
      )
    }

    return result
  }, [prompts, search, filter])

  const FILTERS = [
    { id: 'all', label: 'All' },
    { id: 'image', label: 'Images' },
    { id: 'video', label: 'Videos' },
    { id: 'text', label: 'Text only' },
  ] as const

  return (
    <>
      <div className="flex flex-col gap-4 h-full">
        <SearchBar value={search} onChange={setSearch} count={prompts.length} />

        {/* Filter pills */}
        <div className="flex items-center gap-1.5">
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                filter === f.id
                  ? 'bg-violet-600/30 text-violet-300 border border-violet-500/30'
                  : 'bg-white/[0.04] text-white/35 border border-white/[0.06] hover:text-white/60'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <Loader2 size={20} className="animate-spin text-white/20" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center">
            <Inbox size={32} className="text-white/10" />
            <div>
              <p className="text-white/25 text-sm">
                {search ? 'No prompts match your search' : 'No prompts saved yet'}
              </p>
              <p className="text-white/15 text-xs mt-0.5">
                {search ? 'Try a different keyword' : 'Create your first prompt on the left'}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 overflow-y-auto pb-4 pr-1">
            {filtered.map((prompt, i) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                onOpen={() => setSelectedIndex(i)}
              />
            ))}
          </div>
        )}
      </div>

      {selectedIndex !== null && (
        <PromptDetailModal
          prompts={filtered}
          index={selectedIndex}
          onClose={() => setSelectedIndex(null)}
          onNavigate={setSelectedIndex}
          onDelete={(id) => {
            onDelete(id)
            setSelectedIndex(null)
          }}
        />
      )}
    </>
  )
}
