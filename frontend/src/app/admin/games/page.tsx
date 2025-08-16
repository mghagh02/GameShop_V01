'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Game {
  id: number;
  title: string;
  platform: 'PlayStation' | 'Xbox';
  price: number;
}

export default function AdminGamesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  async function fetchGames() {
    try {
      const res = await fetch('http://localhost:3001/api/games', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to fetch games');
      const data = await res.json();
      setGames(data);
    } catch (error) {
      console.error("Error fetching games for admin:", error);
      alert('Could not fetch games. The backend server might not be running.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchGames();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('آیا از حذف این بازی مطمئن هستید؟')) {
      return;
    }

    try {
      const res = await fetch(`http://localhost:3001/api/games/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        alert('بازی با موفقیت حذف شد.');
        // Refresh the list
        fetchGames();
      } else {
        alert('حذف بازی با شکست مواجه شد.');
      }
    } catch (error) {
      console.error('Error deleting game:', error);
      alert('An error occurred while deleting the game.');
    }
  };

  if (loading) {
    return <p className="text-white text-center">در حال بارگذاری...</p>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl text-white">لیست بازی‌ها</h2>
        <Link href="/admin/games/new" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors">
          افزودن بازی جدید
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-slate-800 text-white text-right">
          <thead>
            <tr className="bg-slate-700">
              <th className="py-2 px-4">عنوان</th>
              <th className="py-2 px-4">پلتفرم</th>
              <th className="py-2 px-4">قیمت</th>
              <th className="py-2 px-4">عملیات</th>
            </tr>
          </thead>
          <tbody>
            {games.length > 0 ? games.map(game => (
              <tr key={game.id} className="border-b border-slate-700 hover:bg-slate-700/50">
                <td className="py-2 px-4">{game.title}</td>
                <td className="py-2 px-4">{game.platform}</td>
                <td className="py-2 px-4">{game.price.toFixed(2)} دلار</td>
                <td className="py-2 px-4">
                  <Link href={`/admin/games/edit/${game.id}`} className="text-yellow-400 hover:text-yellow-300 ml-4">ویرایش</Link>
                  <button onClick={() => handleDelete(game.id)} className="text-red-500 hover:text-red-400">حذف</button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={4} className="text-center py-4 text-slate-400">
                  هیچ بازی‌ای یافت نشد.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
