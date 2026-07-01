import type { Config, Context } from '@netlify/edge-functions'

// User-agent substrings for bots that scrape content for AI training or
// AI-powered answer engines. Matched case-insensitively against the
// request's User-Agent header.
const BLOCKED_USER_AGENTS = [
  'gptbot',
  'chatgpt-user',
  'oai-searchbot',
  'claudebot',
  'claude-web',
  'anthropic-ai',
  'google-extended',
  'ccbot',
  'perplexitybot',
  'perplexity-user',
  'bytespider',
  'meta-externalagent',
  'facebookbot',
  'amazonbot',
  'applebot-extended',
  'cohere-ai',
  'diffbot',
  'youbot',
]

export default async (req: Request, context: Context) => {
  const userAgent = req.headers.get('user-agent')?.toLowerCase() ?? ''

  if (BLOCKED_USER_AGENTS.some((bot) => userAgent.includes(bot))) {
    return new Response('Access denied', { status: 403 })
  }

  return
}

export const config: Config = {
  path: '/*',
}
