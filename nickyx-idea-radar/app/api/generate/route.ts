import { NextRequest, NextResponse } from 'next/server';
import { buildIdeaPrompt } from '@/lib/prompt';
import { GenerateIdeasResponse } from '@/lib/types';

function stripCodeFence(text: string) {
  return text
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

export async function POST(request: NextRequest) {
  try {
    const { keyword } = (await request.json()) as { keyword?: string };

    if (!keyword || !keyword.trim()) {
      return NextResponse.json({ error: 'keyword is required' }, { status: 400 });
    }

    const baseUrl = process.env.AI_BASE_URL;
    const apiKey = process.env.AI_API_KEY;
    const model = process.env.AI_MODEL || 'gpt-4o-mini';

    if (!baseUrl || !apiKey) {
      return NextResponse.json(
        { error: 'Missing AI_BASE_URL or AI_API_KEY environment variable' },
        { status: 500 }
      );
    }

    const prompt = buildIdeaPrompt(keyword.trim());

    const response = await fetch(`${baseUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.8,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `AI request failed: ${response.status} ${errorText}` },
        { status: 500 }
      );
    }

    const data = await response.json();
    const rawContent = data?.choices?.[0]?.message?.content;

    if (typeof rawContent !== 'string' || !rawContent.trim()) {
      return NextResponse.json({ error: 'AI returned empty content' }, { status: 500 });
    }

    const cleaned = stripCodeFence(rawContent);

    let parsed: GenerateIdeasResponse;
    try {
      parsed = JSON.parse(cleaned) as GenerateIdeasResponse;
    } catch {
      return NextResponse.json({ error: 'AI returned invalid JSON' }, { status: 500 });
    }

    if (!Array.isArray(parsed.ideas)) {
      return NextResponse.json({ error: 'AI returned invalid ideas format' }, { status: 500 });
    }

    return NextResponse.json({
      keyword: parsed.keyword || keyword.trim(),
      ideas: parsed.ideas,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
