import { NextRequest, NextResponse } from 'next/server';
import { FORM_TEMPLATES } from '@/lib/formTemplates';
import { generateExcel, generateFileName } from '@/lib/excelGenerator';

export async function POST(req: NextRequest) {
  try {
    const { templateId, fields } = await req.json();

    const template = FORM_TEMPLATES.find(t => t.id === templateId);
    if (!template) {
      return NextResponse.json({ error: '帳票テンプレートが見つかりません' }, { status: 404 });
    }

    const buffer = await generateExcel(template, fields);
    const fileName = generateFileName(template, fields);

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(fileName)}`,
      }
    });
  } catch (error) {
    console.error('Excel export error:', error);
    return NextResponse.json({ error: 'Excelファイルの生成に失敗しました。もう一度お試しください。' }, { status: 500 });
  }
}
