'use client';

import { useEffect, useState } from 'react';

interface Emotion {
  id: number;
  text: string;
  drink: string;
  createdAt: string;
}

export default function HistoryPage() {
  const [history, setHistory] = useState<Emotion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await fetch('/api/emotions');
        if (!response.ok) {
          throw new Error('기록을 불러오는데 실패했습니다.');
        }
        const data = await response.json();
        setHistory(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="min-h-screen bg-amber-50">
      <Header />
      <main className="p-4 sm:p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">☕ 내 감정 기록</h1>
        
        {loading && <p className="text-center">로딩 중...</p>}
        {error && <p className="text-red-500 text-center">{error}</p>}

        {!loading && !error && (
          <div className="space-y-4">
            {history.length === 0 ? (
              <p className="text-center text-gray-500">기록이 없습니다. 오늘의 감정을 작성해 보세요!</p>
            ) : (
              <ul className="space-y-3">
                {history.map((item) => (
                  <li key={item.id} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-lg text-gray-700">“{item.text}”</p>
                        <p className="text-sm text-gray-500 mt-1">추천 음료: <span className="font-medium text-amber-600">{item.drink}</span></p>
                      </div>
                      <p className="text-xs text-gray-400 self-start">{new Date(item.createdAt).toLocaleString()}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </main>
    </div>
  );
}