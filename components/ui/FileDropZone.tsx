'use client';

import React, { useCallback, useState } from 'react';

type Props = {
  onFileDrop: (file: File) => void;
  accept?: string;
  maxSizeMB?: number;
  label?: string;
  icon?: string;
};

export function FileDropZone({ onFileDrop, accept, maxSizeMB = 20, label = 'ファイルをドラッグ&ドロップ', icon = '📁' }: Props) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (!file) return;
    if (file.size > maxSizeMB * 1024 * 1024) {
      alert(`ファイルサイズが${maxSizeMB}MBを超えています`);
      return;
    }
    onFileDrop(file);
  }, [onFileDrop, maxSizeMB]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > maxSizeMB * 1024 * 1024) {
      alert(`ファイルサイズが${maxSizeMB}MBを超えています`);
      return;
    }
    onFileDrop(file);
    e.target.value = '';
  }, [onFileDrop, maxSizeMB]);

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`border-4 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer
        ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'}
      `}
    >
      <div className="text-6xl mb-4">{icon}</div>
      <p className="text-xl text-gray-600 mb-4">{label}</p>
      <label className="cursor-pointer">
        <span className="bg-blue-600 text-white px-6 py-3 rounded-xl text-lg font-bold hover:bg-blue-700 transition-colors">
          ファイルを選択
        </span>
        <input type="file" accept={accept} onChange={handleChange} className="hidden" />
      </label>
    </div>
  );
}
