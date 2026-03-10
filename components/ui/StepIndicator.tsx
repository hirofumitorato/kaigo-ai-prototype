'use client';

import React from 'react';

type Props = {
  currentStep: number;
  totalSteps: number;
};

const STEP_LABELS = ['帳票選択', '情報入力', '確認・修正', '分析結果'];

export function StepIndicator({ currentStep, totalSteps }: Props) {
  return (
    <div className="w-full bg-white shadow-sm py-4 px-6 mb-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between">
          {Array.from({ length: totalSteps }, (_, i) => {
            const step = i + 1;
            const isCompleted = step < currentStep;
            const isCurrent = step === currentStep;
            return (
              <React.Fragment key={step}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold border-4 transition-all
                      ${isCurrent ? 'bg-blue-600 border-blue-600 text-white scale-110' : ''}
                      ${isCompleted ? 'bg-green-500 border-green-500 text-white' : ''}
                      ${!isCurrent && !isCompleted ? 'bg-gray-100 border-gray-300 text-gray-400' : ''}
                    `}
                  >
                    {isCompleted ? '✓' : step}
                  </div>
                  <span className={`mt-1 text-sm font-medium ${isCurrent ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'}`}>
                    {STEP_LABELS[i]}
                  </span>
                </div>
                {i < totalSteps - 1 && (
                  <div className={`flex-1 h-1 mx-2 rounded ${isCompleted ? 'bg-green-400' : 'bg-gray-200'}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
