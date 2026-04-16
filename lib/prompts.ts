import { supabase } from './supabase'
import { Prompt } from '@/types'
import { autoTitle } from './utils'

export async function getPrompts(): Promise<Prompt[]> {
  const { data, error } = await supabase
    .from('prompts')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Prompt[]
}

export async function savePrompt(params: {
  prompt_text: string
  media_url?: string
  media_type?: 'image' | 'video'
  tags?: string[]
  created_by?: string
}): Promise<Prompt> {
  const { data, error } = await supabase
    .from('prompts')
    .insert({
      title: autoTitle(params.prompt_text),
      prompt_text: params.prompt_text,
      media_url: params.media_url ?? null,
      media_type: params.media_type ?? null,
      tags: params.tags ?? [],
      created_by: params.created_by ?? 'team',
    })
    .select()
    .single()

  if (error) throw error
  return data as Prompt
}

export async function deletePrompt(id: string): Promise<void> {
  const { error } = await supabase.from('prompts').delete().eq('id', id)
  if (error) throw error
}