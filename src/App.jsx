import React from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import NavBar from "./components/NavBar";
import Home from "./components/Home";
import Paste from "./components/Paste";
import ViewPaste from "./components/ViewPaste";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <div className="min-h-screen bg-slate-950 flex flex-col font-sans antialiased text-slate-100">
          <NavBar />
          <main className="flex-1">
            <Home />
          </main>
        </div>
      ),
    },
    {
      path: "/pastes",
      element: (
        <div className="min-h-screen bg-slate-950 flex flex-col font-sans antialiased text-slate-100">
          <NavBar />
          <main className="flex-1">
            <Paste />
          </main>
        </div>
      ),
    },
    {
      path: "/paste/:id",
      element: (
        <div className="min-h-screen bg-slate-950 flex flex-col font-sans antialiased text-slate-100">
          <NavBar />
          <main className="flex-1">
            <ViewPaste />
          </main>
        </div>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
