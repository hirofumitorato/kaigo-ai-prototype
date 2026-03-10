'use client';

import React, { useState, useRef, useCallback } from 'react';

type Props = {
  onRecordingComplete: (blob: Blob) => void;
};

export function RecordButton({ onRecordingComplete }: Props) {
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        onRecordingComplete(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch {
      alert('マイクへのアクセスが拒否されました。ブラウザの設定を確認してください。');
    }
  }, [onRecordingComplete]);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  }, [isRecording]);

  return (
    <div className="flex flex-col items-center gap-4">
      {!isRecording ? (
        <button
          onClick={startRecording}
          className="w-40 h-40 rounded-full bg-red-500 hover:bg-red-600 text-white flex flex-col items-center justify-center gap-2 shadow-xl active:scale-95 transition-all text-6xl"
          title="録音開始"
        >
          🎤
          <span className="text-base font-bold">録音開始</span>
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="w-40 h-40 rounded-full bg-red-700 text-white flex flex-col items-center justify-center gap-2 shadow-xl active:scale-95 transition-all animate-pulse text-6xl"
          title="録音停止"
        >
          ⏹
          <span className="text-base font-bold">録音停止</span>
        </button>
      )}
      {isRecording && (
        <div className="flex items-center gap-2 text-red-600 text-xl font-bold">
          <div className="w-4 h-4 bg-red-600 rounded-full animate-pulse" />
          録音中...
        </div>
      )}
    </div>
  );
}
