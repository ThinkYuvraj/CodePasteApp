import { useState } from "react";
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
        <div>
          <NavBar />
          <Home />
        </div>
      ),
    },
    {
      path: "/pastes",
      element: (
        <div>
          <NavBar />
          <Paste />
        </div>
      ),
    },
    {
      path: "/paste/:id",
      element: (
        <div>
          <NavBar />
          <ViewPaste />
        </div>
      ),
    },
  ]);

  return (
    <div className="flex h-screen bg-slate-400">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
