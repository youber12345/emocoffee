import DrinkCard from "../components/DrinkCard";

export default function CafePage({ searchParams }: { searchParams: { emotion: string, drink: string } }) {
  const { emotion, drink = "americano" } = searchParams;

  return (
    <main className="flex flex-col min-h-screen items-center justify-center bg-gradient-to-br from-stone-800 via-stone-900 to-black p-4 text-white">
      <div className="w-full max-w-md mx-auto bg-black/20 rounded-2xl p-8 shadow-lg text-center">
        <p className="text-lg text-yellow-200 mb-2">'{emotion}' 감정을 위한 특별한 레시피</p>
        <h1 className="text-4xl font-bold text-yellow-100 mb-6">오늘의 추천 음료</h1>
        <DrinkCard drink={drink} emotion={emotion} />
      </div>
    </main>
  );
}
