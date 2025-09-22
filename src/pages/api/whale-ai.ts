import { NextApiRequest, NextApiResponse } from 'next';
import { WhaleAIRequest, WhaleAIResponse } from '@/types/telegram';
import { generateMockResponse } from '@/lib/mockResponses';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<WhaleAIResponse>
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      response: '',
      error: 'Method not allowed'
    });
  }

  try {
    const { message, user }: WhaleAIRequest = req.body;

    // Validate request
    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        response: '',
        error: 'Message is required'
      });
    }

    // Log request (in production, use proper logging)
    console.log('Whale AI Request:', {
      message: message.substring(0, 100),
      userId: user?.id,
      timestamp: new Date().toISOString()
    });

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));

    // Generate response (in production, this would call your AI service)
    const aiResponse = generateMockResponse(message);

    // Return successful response
    res.status(200).json({
      success: true,
      response: aiResponse
    });

  } catch (error) {
    console.error('Whale AI API Error:', error);
    
    res.status(500).json({
      success: false,
      response: '',
      error: 'Internal server error'
    });
  }
}

// Example of how to integrate with a real AI service:
/*
async function callRealAIService(message: string, user?: TelegramUser): Promise<string> {
  const response = await fetch('https://your-ai-service.com/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${process.env.AI_SERVICE_API_KEY}`
    },
    body: JSON.stringify({
      message,
      context: 'whale_tracker',
      user_id: user?.id
    })
  });

  if (!response.ok) {
    throw new Error(`AI Service error: ${response.status}`);
  }

  const data = await response.json();
  return data.response;
}
*/
