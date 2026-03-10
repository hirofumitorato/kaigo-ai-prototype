import { FormTemplate } from '@/types';

export function buildAnalysisPrompt(
  combinedText: string,
  template: FormTemplate
): string {
  const fieldsDescription = template.fields
    .map(f => `- ${f.id}（${f.label}）: ${f.aiHint}`)
    .join('\n');

  return `
あなたは介護事業所のベテランケアマネジャーです。
以下の【入力テキスト】を読み、【帳票項目】の各フィールドに適切な情報を抽出・要約してください。

【帳票種別】
${template.name}

【帳票項目】
${fieldsDescription}

【入力テキスト】
${combinedText}

【出力形式】
必ず以下のJSON形式のみで出力してください。マークダウンや説明文は不要です。
各フィールドのidをキー、抽出した内容を値とするJSONオブジェクトを返してください。
情報が見当たらない場合は空文字列("")としてください。
日付はYYYY-MM-DD形式で出力してください。

{
  "フィールドid": "抽出した内容",
  ...
}
`.trim();
}

export function buildOcrPrompt(): string {
  return `
この画像から文字をすべて読み取り、テキストとして出力してください。
手書き文字・印刷文字・ホワイトボードの内容を含めて読み取ってください。
図や表がある場合は、内容をできる限りテキストで表現してください。
画像に文字が含まれない場合は「（文字なし）」と出力してください。
`.trim();
}
