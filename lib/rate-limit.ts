import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

// 3 requests per minute per IP
export const perMinuteLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(3, '1 m'),
  prefix: 'refine:minute',
})

// 10 requests per hour per IP
export const perHourLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(10, '1 h'),
  prefix: 'refine:hour',
})

// 40 requests per hour globally
export const globalLimit = new Ratelimit({
  redis,
  limiter: Ratelimit.slidingWindow(40, '1 h'),
  prefix: 'refine:global',
})

export async function checkRateLimit(ip: string): Promise<{
  allowed: boolean
  reason?: string
  retryAfter?: number
}> {
  const [minute, hour, global] = await Promise.all([
    perMinuteLimit.limit(ip),
    perHourLimit.limit(ip),
    globalLimit.limit('global'),
  ])

  if (!minute.success) {
    return {
      allowed: false,
      reason: 'Too many requests. Please wait a moment.',
      retryAfter: Math.ceil((minute.reset - Date.now()) / 1000),
    }
  }

  if (!hour.success) {
    return {
      allowed: false,
      reason: 'Hourly limit reached. Try again later.',
      retryAfter: Math.ceil((hour.reset - Date.now()) / 1000),
    }
  }

  if (!global.success) {
    return {
      allowed: false,
      reason: 'Service is busy. Try again in a few minutes.',
      retryAfter: Math.ceil((global.reset - Date.now()) / 1000),
    }
  }

  return { allowed: true }
}