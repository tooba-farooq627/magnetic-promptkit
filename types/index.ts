export type ModelTarget = 'kling' | 'wan' | 'veo'

export interface Prompt {
  id: string
  title: string
  prompt_text: string
  media_url: string | null
  media_type: 'image' | 'video' | null
  tags: string[]
  created_by: string
  created_at: string
}

export interface RefineResult {
  refined: string
  model: ModelTarget
}