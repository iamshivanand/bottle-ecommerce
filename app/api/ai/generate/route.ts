import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const apiKey = process.env.NANO_BANANA_API_KEY;
    if (!apiKey) {
      console.error('NANO_BANANA_API_KEY is not set');
      // Mock response if API key is missing for demo / dev purposes
      return NextResponse.json({ 
        url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1000&auto=format&fit=crop',
        note: 'Mock image returned because API Key is missing'
      });
    }

    // Call Nano Banana API (Hypothetical Endpoint based on FSD)
    const response = await fetch('https://api.nano-banana.com/v1/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        prompt: prompt,
        model: 'flux-pro', // Example model
        width: 1024,
        height: 1024,
      }),
    });

    if (!response.ok) {
      throw new Error(`Nano Banana API error: ${response.statusText}`);
    }

    const data = await response.json();
    return NextResponse.json({ url: data.output_url });

  } catch (error) {
    console.error('AI Generation Error:', error);
    return NextResponse.json({ error: 'Failed to generate image' }, { status: 500 });
  }
}
