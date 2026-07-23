export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100">
      <header className="bg-slate-900 text-white p-4 shadow-md">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
      </header>
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  )
}
