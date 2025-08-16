'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';

interface Game {
  title: string;
  platform: string;
  price: number;
  description: string;
}

export default function EditGamePage() {
  const [game, setGame] = useState<Game | null>(null);
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState('PlayStation');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');

  const router = useRouter();
  const params = useParams();
  const id = params.id;

  useEffect(() => {
    if (!id) return;
    async function fetchGame() {
      try {
        const res = await fetch(`http://localhost:3001/api/games/${id}`);
        if (res.ok) {
          const data = await res.json();
          setGame(data);
          setTitle(data.title);
          setPlatform(data.platform);
          setPrice(data.price.toString());
          setDescription(data.description);
        } else {
          alert('Game not found.');
          router.push('/admin/games');
        }
      } catch (error) {
        console.error('Failed to fetch game details:', error);
        alert('An error occurred while fetching game data.');
      }
    }
    fetchGame();
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const updatedGame = { title, platform, price: parseFloat(price), description };

    try {
      const res = await fetch(`http://localhost:3001/api/games/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedGame),
      });

      if (res.ok) {
        alert('بازی با موفقیت ویرایش شد!');
        router.push('/admin/games');
      } else {
        alert('ویرایش بازی با شکست مواجه شد.');
      }
    } catch (error) {
      console.error('Error updating game:', error);
      alert('An error occurred. The backend server might not be running.');
    }
  };

  if (!game) {
    return <p className="text-white text-center">در حال بارگذاری فرم ویرایش...</p>;
  }

  return (
    <div>
      <h2 className="text-xl text-white mb-4">ویرایش بازی: {game.title}</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto text-right">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-1">عنوان بازی</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
            required
          />
        </div>
        <div>
          <label htmlFor="platform" className="block text-sm font-medium text-slate-300 mb-1">پلتفرم</label>
          <select
            id="platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
          >
            <option>PlayStation</option>
            <option>Xbox</option>
          </select>
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-slate-300 mb-1">قیمت (دلار)</label>
          <input
            type="number"
            id="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
            required
            step="0.01"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-1">توضیحات</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white"
            required
          ></textarea>
        </div>
        <div className="text-left">
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded">
            ذخیره تغییرات
          </button>
        </div>
      </form>
    </div>
  );
}
