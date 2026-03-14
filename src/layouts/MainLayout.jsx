import { Outlet } from 'react-router-dom';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 bg-white shadow-md p-4">Sidebar</aside>
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white shadow px-4 flex items-center">Header</header>
        <main className="p-6 flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}