import Link from 'next/link';
import Image from 'next/image';

interface Game {
  id: number;
  title: string;
  platform: 'PlayStation' | 'Xbox';
  price: number;
  image: string;
}

const GameCard = ({ game }: { game: Game }) => {
  return (
    <Link href={`/games/${game.id}`} className="block bg-slate-800 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 group">
      <div className="relative h-48">
        {/* The image path is from the mock API, but the actual image files don't exist yet.
            This will result in a broken image, but it's expected for now.
            I will replace this with a placeholder div to avoid 404 errors in the console. */}
        <div className="w-full h-full bg-slate-700 flex items-center justify-center">
            <span className="text-slate-400 text-sm">تصویر بازی</span>
        </div>
      </div>
      <div className="p-4 text-right">
        <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{game.title}</h3>
        <p className="text-sm text-slate-400">{game.platform}</p>
        <p className="text-lg font-semibold text-amber-500 mt-2">{game.price.toFixed(2)} دلار</p>
      </div>
    </Link>
  );
};

export default GameCard;
