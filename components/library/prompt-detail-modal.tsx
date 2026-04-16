'use client'

import { useEffect, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight, Trash2, Film, ImageIcon, User, Clock } from 'lucide-react'
import { Prompt } from '@/types'
import { CopyButton } from '@/components/shared/copy-button'
import { formatDate } from '@/lib/utils'

interface PromptDetailModalProps {
  prompts: Prompt[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
  onDelete: (id: string) => void
}

export function PromptDetailModal({
  prompts,
  index,
  onClose,
  onNavigate,
  onDelete,
}: PromptDetailModalProps) {
  const prompt = prompts[index]
  const hasPrev = index > 0
  const hasNext = index < prompts.length - 1

  const handlePrev = useCallback(() => {
    if (hasPrev) onNavigate(index - 1)
  }, [hasPrev, index, onNavigate])

  const handleNext = useCallback(() => {
    if (hasNext) onNavigate(index + 1)
  }, [hasNext, index, onNavigate])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, handlePrev, handleNext])

  if (!prompt) return null

  const handleDelete = () => {
    onDelete(prompt.id)
    if (hasNext) onNavigate(index)
    else if (hasPrev) onNavigate(index - 1)
    else onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex w-full h-full max-w-[1200px] max-h-[800px] mx-auto my-auto rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0f0f0f] shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-1.5 rounded-lg bg-black/40 border border-white/[0.08] text-white/40 hover:text-white/80 hover:bg-black/60 transition-all"
        >
          <X size={16} />
        </button>

        {/* Left — media */}
        <div className="w-1/2 flex-shrink-0 bg-black flex items-center justify-center relative">
          {prompt.media_url ? (
            <>
              {prompt.media_type === 'video' ? (
                <video
                  key={prompt.id}
                  src={prompt.media_url}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  loop
                  muted
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={prompt.id}
                  src={prompt.media_url}
                  alt={prompt.title}
                  className="w-full h-full object-contain"
                />
              )}
              <div className="absolute top-3 left-3">
                <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/70 text-white/50 text-xs backdrop-blur-sm">
                  {prompt.media_type === 'video' ? <Film size={10} /> : <ImageIcon size={10} />}
                  {prompt.media_type}
                </span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 text-white/10">
              <ImageIcon size={48} />
              <p className="text-sm">No media</p>
            </div>
          )}

          {/* Prev/Next over image */}
          {hasPrev && (
            <button
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-black/50 border border-white/[0.08] text-white/50 hover:text-white hover:bg-black/70 transition-all"
            >
              <ChevronLeft size={20} />
            </button>
          )}
          {hasNext && (
            <button
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-black/50 border border-white/[0.08] text-white/50 hover:text-white hover:bg-black/70 transition-all"
            >
              <ChevronRight size={20} />
            </button>
          )}

          {/* Counter */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/60 border border-white/[0.08] text-white/30 text-xs backdrop-blur-sm">
            {index + 1} / {prompts.length}
          </div>
        </div>

        {/* Divider */}
        <div className="w-px bg-white/[0.06] flex-shrink-0" />

        {/* Right — details */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto p-7">
            <h2 className="text-white/90 font-semibold text-lg leading-snug mb-4">
              {prompt.title}
            </h2>

            <div className="mb-5">
              <p className="text-white/35 text-xs uppercase tracking-widest mb-2 font-medium">Prompt</p>
              <p className="text-white/70 text-sm leading-relaxed">{prompt.prompt_text}</p>
            </div>

            {prompt.tags && prompt.tags.length > 0 && (
              <div className="mb-5">
                <p className="text-white/35 text-xs uppercase tracking-widest mb-2 font-medium">Tags</p>
                <div className="flex flex-wrap gap-1.5">
                  {prompt.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-violet-500/10 text-violet-300/70 text-xs border border-violet-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-4 text-white/25 text-xs">
              {prompt.created_by && (
                <span className="flex items-center gap-1.5">
                  <User size={11} />
                  {prompt.created_by}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Clock size={11} />
                {formatDate(prompt.created_at)}
              </span>
            </div>
          </div>

          {/* Actions footer */}
          <div className="flex items-center justify-between px-7 py-4 border-t border-white/[0.05]">
            <CopyButton text={prompt.prompt_text} size="md" />
            <button
              onClick={handleDelete}
              disabled={prompt.id.startsWith('optimistic-')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white/30 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 transition-all text-xs"
            >
              <Trash2 size={12} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
