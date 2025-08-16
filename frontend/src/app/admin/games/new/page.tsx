'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewGamePage() {
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState('PlayStation');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('/images/placeholder.jpg'); // Default placeholder
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newGame = { title, platform, price: parseFloat(price), description, image };

    try {
      const res = await fetch('http://localhost:3001/api/games', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGame),
      });
      if (res.ok) {
        alert('بازی با موفقیت اضافه شد!');
        router.push('/admin/games'); // Redirect to the games list
      } else {
        alert('اضافه کردن بازی با شکست مواجه شد.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('An error occurred. The backend server might not be running.');
    }
  };

  return (
    <div>
      <h2 className="text-xl text-white mb-4">افزودن بازی جدید</h2>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg mx-auto text-right">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-1">عنوان بازی</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="platform" className="block text-sm font-medium text-slate-300 mb-1">پلتفرم</label>
          <select
            id="platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-blue-500 focus:border-blue-500"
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
            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-blue-500 focus:border-blue-500"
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
            className="w-full bg-slate-800 border border-slate-700 rounded-md p-2 text-white focus:ring-blue-500 focus:border-blue-500"
            required
          ></textarea>
        </div>
        <div className="text-left">
          <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded transition-colors">
            ذخیره
          </button>
        </div>
      </form>
    </div>
  );
}
