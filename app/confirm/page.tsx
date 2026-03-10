'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { StepIndicator } from '@/components/ui/StepIndicator';
import { BigButton } from '@/components/ui/BigButton';
import { FORM_TEMPLATES } from '@/lib/formTemplates';
import { useSession } from '@/contexts/SessionContext';
import type { SessionData } from '@/types';

const INPUT_LABELS: Record<string, string> = {
  voice: '🎤 音声入力',
  image: '📷 画像入力',
  file: '📄 ファイル',
  text: '✏️ テキスト入力',
};

export default function ConfirmPage() {
  const router = useRouter();
  const { session, updateSession } = useSession();
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Record<string, string>>(
    Object.fromEntries(Object.entries(session.inputs ?? {}).map(([k, v]) => [k, v ?? '']))
  );
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');

  const template = FORM_TEMPLATES.find(t => t.id === session.templateId);

  if (!template || !session.inputs) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-2xl text-red-600 font-bold">入力データがありません</p>
          <button onClick={() => router.push('/')} className="bg-blue-600 text-white px-8 py-4 rounded-xl text-xl font-bold">
            最初からやり直す
          </button>
        </div>
      </div>
    );
  }

  const combinedText = Object.values(editValues).filter(Boolean).join('\n\n');

  const handleAnalyze = async () => {
    if (!combinedText.trim()) {
      setError('入力テキストがありません');
      return;
    }
    setIsAnalyzing(true);
    setError('');
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ templateId: session.templateId, combinedText }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      updateSession({
        extractedFields: data.extractedFields,
        confirmedText: combinedText,
        inputs: editValues as SessionData['inputs'],
      });
      router.push('/result');
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'AI分析に失敗しました';
      setError(msg);
      setIsAnalyzing(false);
    }
  };

  const activeInputs = Object.entries(editValues).filter(([, v]) => v);

  return (
    <>
      {isAnalyzing && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex flex-col items-center justify-center">
          <div className="bg-white rounded-2xl p-10 text-center shadow-2xl max-w-sm mx-4">
            <div className="w-20 h-20 border-8 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-6" />
            <p className="text-2xl font-bold text-gray-800 mb-2">AIが分析中です</p>
            <p className="text-lg text-gray-500">少々お待ちください...</p>
          </div>
        </div>
      )}

      <main className="min-h-screen bg-gray-50">
        <StepIndicator currentStep={3} totalSteps={4} />
        <div className="max-w-3xl mx-auto px-4 pb-12">
          <div className="mb-6">
            <h1 className="text-3xl font-black text-gray-800">入力内容の確認・修正</h1>
            <p className="text-xl text-blue-600 font-bold mt-1">{template.name}</p>
          </div>

          {activeInputs.length === 0 && (
            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-6 text-yellow-800 text-xl mb-6">
              ⚠️ 入力データがありません。入力画面に戻ってください。
            </div>
          )}

          <div className="space-y-4 mb-6">
            {activeInputs.map(([key, value]) => (
              <div key={key} className="bg-white rounded-2xl shadow-sm p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-700">{INPUT_LABELS[key] || key}</h3>
                  <button
                    onClick={() => setEditingKey(editingKey === key ? null : key)}
                    className="text-blue-600 text-base font-bold hover:underline px-3 py-1 border border-blue-200 rounded-lg"
                  >
                    {editingKey === key ? '完了' : '✏️ 修正する'}
                  </button>
                </div>
                {editingKey === key ? (
                  <textarea
                    value={editValues[key]}
                    onChange={(e) => setEditValues(prev => ({ ...prev, [key]: e.target.value }))}
                    rows={6}
                    className="w-full border-2 border-blue-400 rounded-xl p-4 text-lg focus:outline-none resize-none"
                  />
                ) : (
                  <p className="text-lg text-gray-600 whitespace-pre-wrap line-clamp-5">{value}</p>
                )}
              </div>
            ))}
          </div>

          {/* 統合プレビュー */}
          <div className="bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 mb-6">
            <h3 className="text-xl font-bold text-blue-700 mb-3">📝 AIに送る内容（統合テキスト）</h3>
            <p className="text-base text-gray-600 whitespace-pre-wrap max-h-48 overflow-y-auto">
              {combinedText || '（入力なし）'}
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 text-red-700 text-lg mb-4">
              ⚠️ {error}
            </div>
          )}

          <div className="space-y-3">
            <BigButton onClick={handleAnalyze} disabled={!combinedText.trim() || isAnalyzing}>
              ✨ AIで分析する
            </BigButton>
            <BigButton onClick={() => router.push(`/input?templateId=${session.templateId}`)} variant="ghost">
              ← 入力に戻る
            </BigButton>
          </div>
        </div>
      </main>
    </>
  );
}
