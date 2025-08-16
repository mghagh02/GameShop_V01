import { notFound } from 'next/navigation';

interface Game {
  id: number;
  title: string;
  platform: 'PlayStation' | 'Xbox';
  price: number;
  image: string;
  description: string;
}

async function getGameDetails(id: string): Promise<Game | null> {
  try {
    const res = await fetch(`http://localhost:3001/api/games/${id}`, { cache: 'no-store' });
    if (res.status === 404) {
      return null;
    }
    if (!res.ok) {
      throw new Error('Failed to fetch game details');
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching game details:", error);
    return null;
  }
}

export default async function GameDetailPage({ params }: { params: { id: string } }) {
  const game = await getGameDetails(params.id);

  if (!game) {
    notFound();
  }

  return (
    <div className="container mx-auto p-8 text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Game Image */}
        <div className="bg-slate-800 rounded-lg flex items-center justify-center p-4">
           <div className="w-full h-96 bg-slate-700 flex items-center justify-center rounded">
                <span className="text-slate-400 text-lg">تصویر بازی</span>
            </div>
        </div>

        {/* Game Info */}
        <div className="flex flex-col justify-center text-right">
          <h1 className="text-4xl font-bold mb-2">{game.title}</h1>
          <p className="text-lg text-slate-400 mb-4">{game.platform}</p>
          <p className="text-xl mb-6">{game.description}</p>
          <div className="flex items-center justify-end space-x-4 space-x-reverse">
            <span className="text-3xl font-bold text-amber-500">{game.price.toFixed(2)} دلار</span>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors">
              افزودن به سبد خرید
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
