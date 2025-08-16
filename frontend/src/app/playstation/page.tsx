import GameCard from "@/components/GameCard";

interface Game {
  id: number;
  title: string;
  platform: 'PlayStation' | 'Xbox';
  price: number;
  image: string;
  description: string;
}

async function getPlayStationGames(): Promise<Game[]> {
  try {
    const res = await fetch('http://localhost:3001/api/games/playstation', { cache: 'no-store' });
    if (!res.ok) {
      throw new Error('Failed to fetch PlayStation games');
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching games:", error);
    return [];
  }
}

export default async function PlayStationPage() {
  const games = await getPlayStationGames();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-white mb-4 border-b-2 border-blue-500 pb-2">بازی‌های پلی‌استیشن</h1>
      {games.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      ) : (
        <p className="text-slate-400">در حال حاضر هیچ بازی پلی‌استیشنی برای نمایش وجود ندارد.</p>
      )}
    </div>
  );
};
