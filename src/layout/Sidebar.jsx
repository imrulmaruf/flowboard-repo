import { NavLink } from "react-router-dom"
import {
  LayoutDashboard,
  KanbanSquare,
  Users,
  Folder,
  Settings
} from "lucide-react"

export default function Sidebar() {

  const linkClass =
    "flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-indigo-50 hover:text-indigo-600 transition"

  const activeClass =
    "bg-indigo-100 text-indigo-600 font-medium"

  return (

    <div className="w-64 bg-white border-r p-6 flex flex-col">

      <h1 className="text-2xl font-bold mb-8 text-indigo-600">
        FlowBoard
      </h1>

      <nav className="flex flex-col gap-2">

      
        <NavLink
          to="/"
          className={({isActive}) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          <LayoutDashboard size={18}/>
          Dashboard
        </NavLink>

     
        <NavLink
          to="/board"
          className={({isActive}) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          <KanbanSquare size={18}/>
          Board
        </NavLink>

        <NavLink
          to="/team"
          className={({isActive}) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          <Users size={18}/>
          Team
        </NavLink>

   
        <NavLink
          to="/projects"
          className={({isActive}) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          <Folder size={18}/>
          Projects
        </NavLink>

      
        <NavLink
          to="/settings"
          className={({isActive}) =>
            `${linkClass} ${isActive ? activeClass : ""}`
          }
        >
          <Settings size={18}/>
          Settings
        </NavLink>

      </nav>

    </div>
  )
}