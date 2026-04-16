'use client'

import { Search, X } from 'lucide-react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  count: number
}

export function SearchBar({ value, onChange, count }: SearchBarProps) {
  return (
    <div className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 focus-within:border-violet-500/30 transition-all">
      <Search size={14} className="text-white/25 shrink-0" />
      <input
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Search prompts..."
        className="flex-1 bg-transparent text-white/70 text-sm placeholder-white/25 focus:outline-none"
      />
      {value ? (
        <button onClick={() => onChange('')} className="text-white/25 hover:text-white/50 transition-colors">
          <X size={13} />
        </button>
      ) : (
        <span className="text-white/20 text-xs">{count} saved</span>
      )}
    </div>
  )
}