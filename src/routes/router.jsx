import { createBrowserRouter } from "react-router-dom";

import AppLayout from "../layout/AppLayout";
import Dashboard from "../pages/Dashboard";
import Board from "../pages/Board";
import Projects from "../pages/Projects";
import Settings from "../pages/Settings";
import Team from "../pages/Team";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "board", element: <Board /> },
      { path: "team", element: <Team /> },
      { path: "projects", element: <Projects /> },
      { path: "settings", element: <Settings /> },
    ],
  },
]);