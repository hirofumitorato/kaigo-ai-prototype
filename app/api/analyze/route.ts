import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { FORM_TEMPLATES } from '@/lib/formTemplates';
import { buildAnalysisPrompt } from '@/lib/prompts';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { templateId, combinedText } = await req.json();

    if (!templateId || !combinedText) {
      return NextResponse.json({ error: 'テンプレートIDまたは入力テキストが不足しています' }, { status: 400 });
    }

    const template = FORM_TEMPLATES.find(t => t.id === templateId);
    if (!template) {
      return NextResponse.json({ error: '帳票テンプレートが見つかりません' }, { status: 404 });
    }

    const prompt = buildAnalysisPrompt(combinedText, template);

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 3000,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0].message.content ?? '{}';
    const extractedFields = JSON.parse(content);

    return NextResponse.json({ extractedFields });
  } catch (error) {
    console.error('Analyze error:', error);
    return NextResponse.json({ error: 'AI分析に失敗しました。もう一度お試しください。' }, { status: 500 });
  }
}
