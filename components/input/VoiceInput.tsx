'use client';

import React, { useState } from 'react';
import { RecordButton } from '@/components/ui/RecordButton';

type Props = {
  value: string;
  onChange: (text: string) => void;
};

export function VoiceInput({ value, onChange }: Props) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleRecordingComplete = async (blob: Blob) => {
    setIsProcessing(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('audio', blob, 'recording.webm');
      const res = await fetch('/api/transcribe', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      onChange(value ? value + '\n' + data.text : data.text);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : '文字起こしに失敗しました';
      setError(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center py-6">
        {isProcessing ? (
          <div className="flex flex-col items-center gap-4 text-blue-600">
            <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-xl font-bold">音声を処理中...</p>
          </div>
        ) : (
          <RecordButton onRecordingComplete={handleRecordingComplete} />
        )}
      </div>
      {error && (
        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 text-red-700 text-lg">
          ⚠️ {error}
        </div>
      )}
      <div>
        <label className="block text-lg font-bold text-gray-700 mb-2">文字起こし結果（修正可能）</label>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={6}
          placeholder="録音すると、ここに文字起こし結果が表示されます。直接入力・修正もできます。"
          className="w-full border-2 border-gray-300 rounded-xl p-4 text-lg focus:border-blue-500 focus:outline-none resize-none"
        />
      </div>
    </div>
  );
}
