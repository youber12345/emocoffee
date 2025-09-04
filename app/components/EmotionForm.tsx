"use client";

import { useState } from "react";

interface EmotionFormProps {
  onSubmit: (emotionText: string) => void;
  loading: boolean;
}

interface EmotionFormProps {
  onSubmit: (emotion: string) => void;
  loading: boolean;
}

export default function EmotionForm({ onSubmit, loading }: EmotionFormProps) {
  const [emotion, setEmotion] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emotion.trim() || loading) return;
    onSubmit(emotion);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
      <textarea
        className="w-full h-32 p-4 bg-black/20 rounded-lg border border-yellow-200/30 focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 outline-none transition-all duration-300 text-white placeholder-gray-400"
        placeholder="오늘 어떤 감정을 느끼셨나요? 차분하게 들려주세요..."
        value={emotion}
        onChange={(e) => setEmotion(e.target.value)}
        disabled={loading}
      />
      <button
        type="submit"
        className="w-full bg-yellow-600 text-stone-900 font-bold py-3 px-4 rounded-lg hover:bg-yellow-500 disabled:bg-gray-600 disabled:text-gray-400 transition-all duration-300 shadow-lg"
        disabled={loading}
      >
        {loading ? '당신을 위한 커피를 찾는 중...' : '나만을 위한 커피 추천받기'}
      </button>
    </form>
  );
}