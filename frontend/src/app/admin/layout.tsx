export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="bg-slate-950 p-4 min-h-full">
        <h1 className="text-2xl font-bold text-white mb-4">پنل مدیریت</h1>
        <div className="bg-slate-900 p-4 rounded-lg">
            {children}
        </div>
    </div>
  )
}
