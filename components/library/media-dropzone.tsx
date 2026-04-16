'use client'

import { useCallback, useState } from 'react'
import { Upload, X, Film, ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MediaDropzoneProps {
  onFileSelect: (file: File) => void
  onClear: () => void
  preview: string | null
  mediaType: 'image' | 'video' | null
  uploading: boolean
  progress: number
}

export function MediaDropzone({
  onFileSelect,
  onClear,
  preview,
  mediaType,
  uploading,
  progress,
}: MediaDropzoneProps) {
  const [dragging, setDragging] = useState(false)

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) onFileSelect(file)
    },
    [onFileSelect]
  )

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) onFileSelect(file)
  }

  if (preview) {
    return (
      <div className="relative w-full h-48 rounded-xl overflow-hidden border border-white/10 group">
        {mediaType === 'video' ? (
          <video src={preview} className="w-full h-full object-cover" muted loop autoPlay />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={onClear}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all"
          >
            <X size={16} />
          </button>
        </div>
        {uploading && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
            <div
              className="h-full bg-violet-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>
    )
  }

  return (
    <label
      onDragOver={e => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={cn(
        'w-full h-48 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200',
        dragging
          ? 'border-violet-500/60 bg-violet-500/5'
          : 'border-white/[0.08] hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.04]'
      )}
    >
      <input
        type="file"
        accept="image/*,video/*"
        onChange={handleChange}
        className="hidden"
      />
      <div className="flex items-center gap-2 text-white/20">
        <ImageIcon size={18} />
        <span className="text-xs">/</span>
        <Film size={18} />
      </div>
      <div className="text-center">
        <p className="text-white/40 text-sm">Drop image or video here</p>
        <p className="text-white/20 text-xs mt-0.5">or click to browse</p>
      </div>
      <Upload size={14} className="text-white/20" />
    </label>
  )
}