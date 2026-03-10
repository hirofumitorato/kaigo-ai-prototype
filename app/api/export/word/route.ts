import { NextRequest, NextResponse } from 'next/server';
import { FORM_TEMPLATES } from '@/lib/formTemplates';
import { generateWord, generateWordFileName } from '@/lib/wordGenerator';

export async function POST(req: NextRequest) {
  try {
    const { templateId, fields } = await req.json();

    const template = FORM_TEMPLATES.find(t => t.id === templateId);
    if (!template) {
      return NextResponse.json({ error: '帳票テンプレートが見つかりません' }, { status: 404 });
    }

    if (!template.outputFormats.includes('word')) {
      return NextResponse.json({ error: 'このテンプレートはWord出力に対応していません' }, { status: 400 });
    }

    const buffer = await generateWord(template, fields);
    const fileName = generateWordFileName(template, fields);

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(fileName)}`,
      }
    });
  } catch (error) {
    console.error('Word export error:', error);
    return NextResponse.json({ error: 'Wordファイルの生成に失敗しました。もう一度お試しください。' }, { status: 500 });
  }
}
