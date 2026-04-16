import { GoogleGenerativeAI } from '@google/generative-ai'
import { ModelTarget } from '@/types'
import { MODEL_SYSTEM_PROMPTS } from '@/constants/models'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export async function refinePrompt(lazyPrompt: string, model: ModelTarget): Promise<string> {
  const geminiModel = genAI.getGenerativeModel({
    model: 'gemini-3.1-pro-preview',
    systemInstruction: MODEL_SYSTEM_PROMPTS[model],
  })

  const result = await geminiModel.generateContent(lazyPrompt)
  const response = result.response
  return response.text().trim()
}