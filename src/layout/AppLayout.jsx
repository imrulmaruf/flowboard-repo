import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"
import Header from "./Header"

export default function AppLayout() {
  return (
    <div className="flex h-screen bg-gray-100">

      <Sidebar />

      <div className="flex flex-col flex-1">
        <Header />

        <main className="p-6 overflow-auto">
          <Outlet />
        </main>
      </div>

    </div>
  )
}