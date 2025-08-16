import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-slate-800 border-b border-slate-700 shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4 text-slate-100">
        <Link href="/" className="text-2xl font-bold text-white hover:text-blue-400 transition-colors">
          Game<span className="text-blue-500">Store</span>
        </Link>
        <nav>
          <ul className="flex space-x-6 items-center">
            <li><Link href="/" className="text-lg font-medium hover:text-blue-400 transition-colors">خانه</Link></li>
            <li><Link href="/playstation" className="text-lg font-medium hover:text-blue-400 transition-colors">پلی‌استیشن</Link></li>
            <li><Link href="/xbox" className="text-lg font-medium hover:text-blue-400 transition-colors">ایکس‌باکس</Link></li>
            <li><Link href="/about" className="text-lg font-medium hover:text-blue-400 transition-colors">درباره ما</Link></li>
            <li><Link href="/contact" className="text-lg font-medium hover:text-blue-400 transition-colors">تماس با ما</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
