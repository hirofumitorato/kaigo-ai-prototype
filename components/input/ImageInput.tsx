'use client';

import React, { useState } from 'react';
import { FileDropZone } from '@/components/ui/FileDropZone';

type Props = {
  value: string;
  onChange: (text: string) => void;
};

export function ImageInput({ value, onChange }: Props) {
  const [preview, setPreview] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleFile = (file: File) => {
    setImageFile(file);
    const url = URL.createObjectURL(file);
    setPreview(url);
    setError('');
  };

  const handleOcr = async () => {
    if (!imageFile) return;
    setIsProcessing(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      const res = await fetch('/api/ocr', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      onChange(value ? value + '\n' + data.text : data.text);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : '画像の読み取りに失敗しました';
      setError(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropZone
        onFileDrop={handleFile}
        accept="image/*"
        icon="📷"
        label="画像をドラッグ&ドロップ、またはクリックして選択"
      />
      {/* モバイルカメラ撮影 */}
      <label className="block">
        <span className="flex items-center justify-center gap-2 bg-orange-500 text-white py-4 px-6 rounded-xl text-xl font-bold cursor-pointer hover:bg-orange-600 transition-colors">
          📸 カメラで撮影（スマートフォン）
        </span>
        <input
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
          className="hidden"
        />
      </label>
      {preview && (
        <div className="space-y-4">
          <div className="relative w-full h-48 rounded-xl overflow-hidden border-2 border-gray-200">
            <img src={preview} alt="プレビュー" className="w-full h-full object-contain bg-gray-50" />
          </div>
          <button
            onClick={handleOcr}
            disabled={isProcessing}
            className="w-full py-4 bg-blue-600 text-white rounded-xl text-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {isProcessing ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                文字を読み取り中...
              </span>
            ) : '🔍 文字を読み取る'}
          </button>
        </div>
      )}
      {error && (
        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-4 text-red-700 text-lg">
          ⚠️ {error}
        </div>
      )}
      <div>
        <label className="block text-lg font-bold text-gray-700 mb-2">読み取り結果（修正可能）</label>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={5}
          placeholder="画像をアップロードして「文字を読み取る」を押すと、ここに結果が表示されます。"
          className="w-full border-2 border-gray-300 rounded-xl p-4 text-lg focus:border-blue-500 focus:outline-none resize-none"
        />
      </div>
    </div>
  );
}
