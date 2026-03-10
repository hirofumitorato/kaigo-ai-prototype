'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { StepIndicator } from '@/components/ui/StepIndicator';
import { BigButton } from '@/components/ui/BigButton';
import { FORM_TEMPLATES } from '@/lib/formTemplates';
import { useSession } from '@/contexts/SessionContext';
import { format } from 'date-fns';

export default function ResultPage() {
  const router = useRouter();
  const { session, updateSession, clearSession } = useSession();
  const [fields, setFields] = useState<Record<string, string>>(session.extractedFields ?? {});
  const [editingField, setEditingField] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState<'excel' | 'word' | null>(null);
  const [error, setError] = useState('');

  const template = FORM_TEMPLATES.find(t => t.id === session.templateId);

  if (!template) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-2xl text-red-600 font-bold">データがありません</p>
          <button onClick={() => router.push('/')} className="bg-blue-600 text-white px-8 py-4 rounded-xl text-xl font-bold">
            最初からやり直す
          </button>
        </div>
      </div>
    );
  }

  const residentName = fields['resident_name'] ?? '';
  const dateStr = format(new Date(), 'yyyyMMdd');
  const baseFileName = `${dateStr}_${residentName ? residentName + '_' : ''}${template.name}`;

  const handleDownload = async (fmt: 'excel' | 'word') => {
    setIsDownloading(fmt);
    setError('');
    try {
      const endpoint = fmt === 'excel' ? '/api/export/excel' : '/api/export/word';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ templateId: session.templateId, fields }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'ダウンロードに失敗しました');
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${baseFileName}.${fmt === 'excel' ? 'xlsx' : 'docx'}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'ダウンロードに失敗しました';
      setError(msg);
    } finally {
      setIsDownloading(null);
    }
  };

  const updateField = (fieldId: string, value: string) => {
    const updated = { ...fields, [fieldId]: value };
    setFields(updated);
    updateSession({ extractedFields: updated });
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <StepIndicator currentStep={4} totalSteps={4} />
      <div className="max-w-3xl mx-auto px-4 pb-12">
        <div className="mb-6 text-center">
          <div className="text-5xl mb-3">✅</div>
          <h1 className="text-3xl font-black text-gray-800">分析完了！</h1>
          <p className="text-xl text-gray-500 mt-1">内容をご確認のうえ、ダウンロードしてください</p>
        </div>

        {/* ファイル名プレビュー */}
        <div className="bg-gray-100 rounded-xl p-4 mb-6 text-center">
          <p className="text-sm text-gray-500 mb-1">出力ファイル名</p>
          <p className="text-base font-mono text-gray-700">
            {baseFileName}.{template.outputFormats[0] === 'excel' ? 'xlsx' : 'docx'}
          </p>
        </div>

        {/* フィールドプレビュー */}
        <div className="space-y-3 mb-8">
          {template.fields.map((field) => (
            <div key={field.id} className="bg-white rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-2">
                <label className="text-lg font-bold text-gray-700">
                  {field.label}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                <button
                  onClick={() => setEditingField(editingField === field.id ? null : field.id)}
                  className="text-blue-600 text-sm font-bold hover:underline px-2 py-1 border border-blue-200 rounded-lg"
                >
                  {editingField === field.id ? '完了' : '✏️'}
                </button>
              </div>
              {editingField === field.id ? (
                field.type === 'select' ? (
                  <select
                    value={fields[field.id] ?? ''}
                    onChange={(e) => updateField(field.id, e.target.value)}
                    className="w-full border-2 border-blue-400 rounded-xl p-3 text-lg"
                  >
                    <option value="">選択してください</option>
                    {field.options?.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ) : (
                  <textarea
                    value={fields[field.id] ?? ''}
                    onChange={(e) => updateField(field.id, e.target.value)}
                    rows={field.type === 'textarea' ? 4 : 2}
                    className="w-full border-2 border-blue-400 rounded-xl p-3 text-lg resize-none focus:outline-none"
                  />
                )
              ) : (
                <p className={`text-lg whitespace-pre-wrap ${!fields[field.id] ? 'text-gray-300 italic' : 'text-gray-700'}`}>
                  {fields[field.id] || '（未入力）'}
                </p>
              )}
            </div>
          ))}
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 text-red-700 text-lg mb-4">
            ⚠️ {error}
          </div>
        )}

        {/* ダウンロードボタン */}
        <div className="space-y-3">
          {template.outputFormats.includes('excel') && (
            <BigButton
              onClick={() => handleDownload('excel')}
              variant="success"
              loading={isDownloading === 'excel'}
            >
              📊 Excelでダウンロード
            </BigButton>
          )}
          {template.outputFormats.includes('word') && (
            <BigButton
              onClick={() => handleDownload('word')}
              variant="primary"
              loading={isDownloading === 'word'}
            >
              📄 Wordでダウンロード
            </BigButton>
          )}
          <BigButton
            onClick={() => {
              clearSession();
              router.push('/');
            }}
            variant="ghost"
          >
            🔄 最初からやり直す
          </BigButton>
        </div>
      </div>
    </main>
  );
}
