'use client';

import React from 'react';

type Props = {
  value: string;
  onChange: (text: string) => void;
};

export function TextInput({ value, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-xl text-gray-600">
        気づいたことや記録したいことを、自由に入力してください。
      </p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={10}
        placeholder="例：田中さんは今日の昼食を完食されました。体調も良く、散歩を希望されています。血圧は140/85でした。"
        className="w-full border-2 border-gray-300 rounded-xl p-5 text-xl focus:border-blue-500 focus:outline-none resize-none leading-relaxed"
      />
      <p className="text-base text-gray-500">
        ※ 入力した内容はAIが自動的に帳票の各項目に振り分けます
      </p>
    </div>
  );
}
