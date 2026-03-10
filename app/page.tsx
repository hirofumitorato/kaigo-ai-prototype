'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { FORM_TEMPLATES } from '@/lib/formTemplates';
import { useSession } from '@/contexts/SessionContext';

const CATEGORY_ICONS: Record<string, string> = {
  care_record: '🏥',
  meeting: '📋',
  internal: '🏢',
  manual: '📝',
};

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  care_record: 'ケアプランのモニタリング内容を記録します',
  meeting: 'サービス担当者会議の議事録を作成します',
  internal: '社内会議・ミーティングの記録を作成します',
  manual: 'サービスの手順・マニュアルを作成します',
};

export default function HomePage() {
  const router = useRouter();
  const { updateSession, clearSession } = useSession();

  const handleSelect = (templateId: string) => {
    clearSession();
    updateSession({ templateId, inputs: {}, extractedFields: {}, confirmedText: '' });
    router.push(`/input?templateId=${templateId}`);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🤖</div>
          <h1 className="text-4xl font-black text-gray-800 mb-3">
            ようこそ
          </h1>
          <h2 className="text-3xl font-bold text-blue-700 mb-4">
            介護記録AIシステム
          </h2>
          <p className="text-xl text-gray-600">
            作りたい書類を選んでください
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FORM_TEMPLATES.map((template) => (
            <button
              key={template.id}
              onClick={() => handleSelect(template.id)}
              className="bg-white rounded-2xl shadow-lg p-8 text-left hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-transparent hover:border-blue-300"
            >
              <div className="text-6xl mb-4">
                {CATEGORY_ICONS[template.category]}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {template.name}
              </h3>
              <p className="text-lg text-gray-500">
                {CATEGORY_DESCRIPTIONS[template.category]}
              </p>
              <div className="mt-4 flex gap-2 flex-wrap">
                {template.outputFormats.map(fmt => (
                  <span
                    key={fmt}
                    className={`px-3 py-1 rounded-full text-sm font-bold
                      ${fmt === 'excel' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}
                  >
                    {fmt === 'excel' ? '📊 Excel' : '📄 Word'}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center text-gray-400 text-base">
          <p>音声・画像・テキストから帳票を自動生成します</p>
        </div>
      </div>
    </main>
  );
}
