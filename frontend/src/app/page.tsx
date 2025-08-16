import GameCard from "@/components/GameCard";

interface Game {
  id: number;
  title: string;
  platform: 'PlayStation' | 'Xbox';
  price: number;
  image: string;
  description: string;
}

async function getGames(): Promise<Game[]> {
  try {
    // Note: Using 'http://backend:3001' might be necessary if running in a containerized env
    // For now, assuming localhost is accessible.
    const res = await fetch('http://localhost:3001/api/games', { cache: 'no-store' });
    if (!res.ok) {
      throw new Error('Failed to fetch games');
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching games:", error);
    return []; // Return an empty array on error
  }
}


export default async function Home() {
  const games = await getGames();

  return (
    <div>
      <section className="text-center my-8">
        <h1 className="text-4xl font-bold text-white">به فروشگاه بازی ما خوش آمدید</h1>
        <p className="text-lg text-slate-300 mt-2">جدیدترین بازی‌های پلی‌استیشن و ایکس‌باکس را پیدا کنید</p>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-white mb-4 border-b-2 border-blue-500 pb-2">آخرین بازی‌ها</h2>
        {games.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <p className="text-slate-400">قادر به بارگذاری بازی‌ها نبودیم. لطفاً بعداً دوباره امتحان کنید.</p>
        )}
      </section>
    </div>
  );
}
