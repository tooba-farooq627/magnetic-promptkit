'use client'

import { useState, useCallback, useRef } from 'react'
import { Loader2, Save, Tag, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MediaDropzone } from './media-dropzone'
import { useUpload } from '@/hooks/library/use-upload'
import { Prompt } from '@/types'

interface PromptCreatorProps {
  onSave: (params: {
    prompt_text: string
    media_url?: string
    media_type?: 'image' | 'video'
    tags?: string[]
    created_by?: string
  }) => Promise<Prompt | null>
}

export function PromptCreator({ onSave }: PromptCreatorProps) {
  const [promptText, setPromptText] = useState('')
  const [createdBy, setCreatedBy] = useState('')
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState('')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null)
  const [saving, setSaving] = useState(false)
  const [savedFlash, setSavedFlash] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const { upload, uploading, progress } = useUpload()

  const handleFileSelect = useCallback((file: File) => {
    setSelectedFile(file)
    const type = file.type.startsWith('video/') ? 'video' : 'image'
    setMediaType(type)
    const url = URL.createObjectURL(file)
    setPreview(url)
  }, [])

  const handleClearMedia = useCallback(() => {
    setSelectedFile(null)
    setPreview(null)
    setMediaType(null)
  }, [])

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      const tag = tagInput.trim().toLowerCase()
      if (tag && !tags.includes(tag)) {
        setTags(prev => [...prev, tag])
      }
      setTagInput('')
    }
  }

  const handleSave = async () => {
    if (!promptText.trim()) return
    setSaving(true)

    try {
      let media_url: string | undefined
      let media_type_final: 'image' | 'video' | undefined

      if (selectedFile) {
        const uploaded = await upload(selectedFile)
        if (uploaded) {
          media_url = uploaded.url
          media_type_final = uploaded.media_type
        }
      }

      const result = await onSave({
        prompt_text: promptText.trim(),
        media_url,
        media_type: media_type_final,
        tags,
        created_by: createdBy.trim() || 'team',
      })

      if (result) {
        setPromptText('')
        setCreatedBy('')
        setTags([])
        setTagInput('')
        handleClearMedia()
        setSavedFlash(true)
        setTimeout(() => setSavedFlash(false), 1500)
        textareaRef.current?.focus()
      }
    } finally {
      setSaving(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      handleSave()
    }
  }

  const isLoading = saving || uploading

  return (
    <div className="flex flex-col gap-4 h-full">
      <div>
        <h2 className="text-white/90 font-semibold text-base">New Prompt</h2>
        <p className="text-white/30 text-xs mt-0.5">⌘+Enter to save instantly</p>
      </div>

      <MediaDropzone
        onFileSelect={handleFileSelect}
        onClear={handleClearMedia}
        preview={preview}
        mediaType={mediaType}
        uploading={uploading}
        progress={progress}
      />

      <textarea
        ref={textareaRef}
        value={promptText}
        onChange={e => setPromptText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your prompt here..."
        rows={5}
        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white/80 text-sm placeholder-white/20 resize-none focus:outline-none focus:border-violet-500/40 focus:bg-white/[0.05] transition-all"
      />

      {/* Tags */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-1.5">
          {tags.map(tag => (
            <span
              key={tag}
              className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-violet-500/10 text-violet-300/80 text-xs border border-violet-500/20"
            >
              {tag}
              <button onClick={() => setTags(prev => prev.filter(t => t !== tag))}>
                <X size={10} className="hover:text-white" />
              </button>
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 bg-white/[0.03] border border-white/[0.08] rounded-xl px-3 py-2">
          <Tag size={13} className="text-white/20 shrink-0" />
          <input
            value={tagInput}
            onChange={e => setTagInput(e.target.value)}
            onKeyDown={handleTagKeyDown}
            placeholder="Add tags (press Enter)"
            className="flex-1 bg-transparent text-white/70 text-sm placeholder-white/20 focus:outline-none"
          />
        </div>
      </div>

      {/* Created by */}
      <input
        value={createdBy}
        onChange={e => setCreatedBy(e.target.value)}
        placeholder="Your name (optional)"
        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-white/70 text-sm placeholder-white/20 focus:outline-none focus:border-violet-500/40 transition-all"
      />

      <button
        onClick={handleSave}
        disabled={!promptText.trim() || isLoading}
        className={cn(
          'w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all duration-200',
          savedFlash
            ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400'
            : promptText.trim() && !isLoading
            ? 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/20'
            : 'bg-white/[0.04] text-white/20 cursor-not-allowed border border-white/[0.06]'
        )}
      >
        {isLoading ? (
          <Loader2 size={15} className="animate-spin" />
        ) : savedFlash ? (
          '✓ Saved!'
        ) : (
          <>
            <Save size={15} />
            Save Prompt
          </>
        )}
      </button>
    </div>
  )
}