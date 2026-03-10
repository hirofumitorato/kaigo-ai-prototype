'use client';

import React, { useState } from 'react';
import { FileDropZone } from '@/components/ui/FileDropZone';

type Props = {
  value: string;
  onChange: (text: string) => void;
};

export function FileInput({ value, onChange }: Props) {
  const [fileName, setFileName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const extractText = async (file: File) => {
    setIsProcessing(true);
    setError('');
    setFileName(file.name);

    try {
      let text = '';
      if (file.type === 'application/pdf') {
        const pdfjsLib = await import('pdfjs-dist');
        pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const texts: string[] = [];
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          texts.push(content.items.map((item) => ('str' in item ? item.str : '')).join(' '));
        }
        text = texts.join('\n');
      } else if (file.name.endsWith('.docx')) {
        const mammoth = await import('mammoth');
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        text = result.value;
      } else {
        text = await file.text();
      }
      onChange(value ? value + '\n' + text : text);
    } catch {
      setError('ファイルの読み取りに失敗しました。PDFまたはWord(.docx)ファイルをお試しください。');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <FileDropZone
        onFileDrop={extractText}
        accept=".pdf,.docx,.txt"
        icon="📄"
        label="PDF・Word・テキストファイルをドラッグ&ドロップ"
      />
      {isProcessing && (
        <div className="flex items-center gap-3 text-blue-600 text-lg">
          <div className="w-6 h-6 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
          ファイルを読み取り中...
        </div>
      )}
      {fileName && !isProcessing && (
        <div className="bg-green-50 border-2 border-green-300 rounded-xl p-4 text-green-700 text-lg">
          ✅ {fileName} を読み込みました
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
          rows={6}
          placeholder="ファイルをアップロードすると、ここにテキストが表示されます。"
          className="w-full border-2 border-gray-300 rounded-xl p-4 text-lg focus:border-blue-500 focus:outline-none resize-none"
        />
      </div>
    </div>
  );
}
