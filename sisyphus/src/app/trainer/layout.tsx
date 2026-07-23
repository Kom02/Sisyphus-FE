export default function TrainerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="bg-indigo-600 text-white p-4 shadow-md">
        <h1 className="text-xl font-bold">Trainer Dashboard</h1>
      </header>
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  )
}
