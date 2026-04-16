'use client'

import { Film, ImageIcon } from 'lucide-react'
import { Prompt } from '@/types'

interface PromptCardProps {
  prompt: Prompt
  onOpen: () => void
}

export function PromptCard({ prompt, onOpen }: PromptCardProps) {
  const isOptimistic = prompt.id.startsWith('optimistic-')

  return (
    <div
      onClick={onOpen}
      className={`group relative rounded-xl border border-white/[0.07] bg-white/[0.03] hover:bg-white/[0.05] hover:border-white/[0.14] transition-all duration-200 cursor-pointer overflow-hidden animate-fadeIn ${
        isOptimistic ? 'opacity-60' : 'opacity-100'
      }`}
    >
      {/* Media preview — full image, contained */}
      {prompt.media_url && (
        <div className="relative w-full bg-black/30 flex items-center justify-center" style={{ height: 160 }}>
          {prompt.media_type === 'video' ? (
            <video
              src={prompt.media_url}
              className="max-w-full max-h-full object-contain"
              style={{ maxHeight: 160 }}
              muted
              loop
              autoPlay
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={prompt.media_url}
              alt={prompt.title}
              className="max-w-full max-h-full object-contain"
              style={{ maxHeight: 160 }}
            />
          )}
          <div className="absolute top-2 left-2">
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/60 text-white/50 text-xs backdrop-blur-sm">
              {prompt.media_type === 'video' ? <Film size={10} /> : <ImageIcon size={10} />}
              {prompt.media_type}
            </span>
          </div>
        </div>
      )}

      <div className="p-3.5">
        <p className="text-white/80 text-sm font-medium truncate mb-1">{prompt.title}</p>
        <p className="text-white/35 text-xs leading-relaxed line-clamp-2">{prompt.prompt_text}</p>

        {prompt.tags && prompt.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2.5">
            {prompt.tags.slice(0, 3).map(tag => (
              <span
                key={tag}
                className="px-1.5 py-0.5 rounded bg-violet-500/10 text-violet-300/60 text-[10px] border border-violet-500/15"
              >
                {tag}
              </span>
            ))}
            {prompt.tags.length > 3 && (
              <span className="px-1.5 py-0.5 rounded bg-white/[0.04] text-white/25 text-[10px]">
                +{prompt.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
