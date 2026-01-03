import { NextApiRequest, NextApiResponse } from 'next'
import OpenAI from 'openai'

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  console.log('Received request:', req.method, req.body)
  
  if (req.method !== 'POST') {
    console.log('Method not allowed:', req.method)
    return res.status(405).json({ error: 'Only POST allowed' })
  }
  
  const { prompt } = req.body
  if (!prompt) {
    console.log('No prompt provided')
    return res.status(400).json({ error: 'No prompt provided' })
  }
  
  try {
    console.log('Sending request to OpenAI with prompt:', prompt)
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
    })
    console.log('Received response from OpenAI')
    res.status(200).json({ reply: completion.choices[0].message?.content })
  } catch (err: any) {
    console.error('OpenAI API Error:', err)
    res.status(500).json({ error: err.message })
  }
} 