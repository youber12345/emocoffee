"use client";

import { useState, useEffect } from "react";

export default function DrinkCard({ drink, emotion }: { drink: string; emotion: string }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const messages = [
      "오늘도 고생했어요.",
      "당신의 기분을 응원합니다!",
      "잠깐 쉬어가도 괜찮아요 ☕",
    ];
    setMessage(messages[Math.floor(Math.random() * messages.length)]);
  }, []);

  return (
    <div className="flex flex-col items-center p-4">
      <img src={`/drinks/${drink}.png`} alt={drink} className="w-40 h-40 rounded-full border-4 border-yellow-200/30 object-cover shadow-2xl mb-4" />
      <h3 className="text-3xl font-bold text-yellow-300 capitalize">{drink}</h3>
      <p className="text-md text-yellow-100 mt-2">"{emotion}"에 어울리는 음료입니다.</p>
      <div className="w-full border-t border-yellow-200/20 my-4"></div>
      {message && <p className="mt-2 italic text-white/80">"{message}"</p>}
    </div>
  );
}