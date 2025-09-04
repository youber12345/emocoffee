"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import EmotionForm from "./components/EmotionForm";

export default function EmotionPage() {
  const [emotion, setEmotion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleEmotionSubmit = async (emotionText: string) => {
    setLoading(true);
    setError(null);
    setEmotion(emotionText);

    try {
      // Get drink recommendation from AI model
      const recommendResponse = await fetch('/api/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emotion: emotionText }),
      });

      if (!recommendResponse.ok) {
        throw new Error('음료 추천을 받는 데 실패했습니다.');
      }

      const { drink: selectedDrink } = await recommendResponse.json();

      // Save the emotion and recommended drink
      const emotionResponse = await fetch('/api/emotions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emotion: emotionText, drink: selectedDrink }),
      });

      if (!emotionResponse.ok) {
        throw new Error('감정 기록에 실패했습니다.');
      }

      // Redirect to cafe page with emotion and drink
      router.push(`/cafe?emotion=${encodeURIComponent(emotionText)}&drink=${selectedDrink}`);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-800 via-stone-900 to-black flex flex-col items-center justify-center p-4 text-white">
      <div className="w-full max-w-md mx-auto bg-black/20 rounded-2xl p-8 shadow-lg">
        <h1 className="text-5xl font-extrabold text-center mb-4 text-yellow-100 tracking-tight">오늘의 감정 한 잔</h1>
        <p className="text-center mb-10 text-lg text-yellow-200 break-keep">당신의 마음에 어울리는 특별한 커피를 준비해 드립니다.</p>
        
        <EmotionForm onSubmit={handleEmotionSubmit} loading={loading} />

        {error && <p className="text-red-400 text-center mt-4">{error}</p>}
      </div>
    </div>
  );
}
