import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { buildOcrPrompt } from '@/lib/prompts';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const imageFile = formData.get('image') as File;

    if (!imageFile) {
      return NextResponse.json({ error: '画像ファイルが見つかりません' }, { status: 400 });
    }

    if (imageFile.size > 20 * 1024 * 1024) {
      return NextResponse.json({ error: 'ファイルサイズが20MBを超えています' }, { status: 400 });
    }

    const buffer = await imageFile.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    const mimeType = imageFile.type;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{
        role: 'user',
        content: [
          { type: 'text', text: buildOcrPrompt() },
          { type: 'image_url', image_url: { url: `data:${mimeType};base64,${base64}`, detail: 'high' } }
        ]
      }],
      max_tokens: 2000,
    });

    return NextResponse.json({ text: response.choices[0].message.content ?? '' });
  } catch (error) {
    console.error('OCR error:', error);
    return NextResponse.json({ error: '画像の読み取りに失敗しました。もう一度お試しください。' }, { status: 500 });
  }
}
