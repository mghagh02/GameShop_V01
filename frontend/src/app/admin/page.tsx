import Link from 'next/link';

const AdminDashboard = () => {
    return (
        <div>
            <h2 className="text-xl text-white mb-4">داشبورد</h2>
            <p className="text-slate-300 mb-4">به پنل مدیریت خوش آمدید. از اینجا می‌توانید بازی‌ها را مدیریت کنید.</p>
            <Link href="/admin/games" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition-colors">
                مدیریت بازی‌ها
            </Link>
        </div>
    );
};

export default AdminDashboard;
