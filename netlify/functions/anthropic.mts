import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic()

export default async () => {
  const response = await anthropic.messages.create({
    model: 'claude-fable-5',
    max_tokens: 4096,
    messages: [
      {
        role: 'user',
        content: 'How can AI improve my coding?',
      },
    ],
  })

  return Response.json(response)
}

export const config = {
  path: '/api/anthropic',
}
