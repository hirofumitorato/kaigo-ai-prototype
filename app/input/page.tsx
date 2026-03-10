'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { StepIndicator } from '@/components/ui/StepIndicator';
import { BigButton } from '@/components/ui/BigButton';
import { VoiceInput } from '@/components/input/VoiceInput';
import { ImageInput } from '@/components/input/ImageInput';
import { FileInput } from '@/components/input/FileInput';
import { TextInput } from '@/components/input/TextInput';
import { FORM_TEMPLATES } from '@/lib/formTemplates';
import { useSession } from '@/contexts/SessionContext';

const TABS = [
  { id: 'voice', label: '音声入力', icon: '🎤' },
  { id: 'image', label: '画像入力', icon: '📷' },
  { id: 'file', label: 'ファイル', icon: '📄' },
  { id: 'text', label: 'テキスト', icon: '✏️' },
] as const;

type TabId = typeof TABS[number]['id'];

function InputPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const templateId = searchParams.get('templateId') ?? '';
  const { session, updateInputs, updateSession } = useSession();
  const [activeTab, setActiveTab] = useState<TabId>('voice');
  const [inputs, setInputs] = useState<Record<string, string>>({
    voice: session.inputs?.voice ?? '',
    image: session.inputs?.image ?? '',
    file: session.inputs?.file ?? '',
    text: session.inputs?.text ?? '',
  });

  const template = FORM_TEMPLATES.find(t => t.id === templateId);

  if (!template) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-2xl text-red-600 font-bold">帳票が選択されていません</p>
          <button onClick={() => router.push('/')} className="bg-blue-600 text-white px-8 py-4 rounded-xl text-xl font-bold">
            トップに戻る
          </button>
        </div>
      </div>
    );
  }

  const updateInput = (key: string, value: string) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  const hasAnyInput = Object.values(inputs).some(v => v.trim());

  const handleNext = () => {
    updateInputs({
      voice: inputs.voice,
      image: inputs.image,
      file: inputs.file,
      text: inputs.text,
    });
    updateSession({ templateId });
    router.push('/confirm');
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <StepIndicator currentStep={2} totalSteps={4} />
      <div className="max-w-3xl mx-auto px-4 pb-12">
        <div className="mb-6">
          <h1 className="text-3xl font-black text-gray-800">情報を入力してください</h1>
          <p className="text-xl text-blue-600 font-bold mt-1">{template.name}</p>
        </div>

        {/* タブ */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 rounded-xl text-center transition-all font-bold
                ${activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-blue-50 border border-gray-200'}
              `}
            >
              <div className="text-2xl">{tab.icon}</div>
              <div className="text-sm mt-1">{tab.label}</div>
              {inputs[tab.id] && (
                <div className="w-2 h-2 bg-green-400 rounded-full mx-auto mt-1" />
              )}
            </button>
          ))}
        </div>

        {/* コンテンツ */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
          {activeTab === 'voice' && (
            <VoiceInput value={inputs.voice} onChange={(v) => updateInput('voice', v)} />
          )}
          {activeTab === 'image' && (
            <ImageInput value={inputs.image} onChange={(v) => updateInput('image', v)} />
          )}
          {activeTab === 'file' && (
            <FileInput value={inputs.file} onChange={(v) => updateInput('file', v)} />
          )}
          {activeTab === 'text' && (
            <TextInput value={inputs.text} onChange={(v) => updateInput('text', v)} />
          )}
        </div>

        <div className="space-y-3">
          <BigButton onClick={handleNext} disabled={!hasAnyInput}>
            次へ進む →
          </BigButton>
          <BigButton onClick={() => router.push('/')} variant="ghost">
            ← 帳票選択に戻る
          </BigButton>
        </div>
      </div>
    </main>
  );
}

export default function InputPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-2xl">読み込み中...</div>}>
      <InputPageContent />
    </Suspense>
  );
}
