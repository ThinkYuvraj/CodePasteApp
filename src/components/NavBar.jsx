import React from "react";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { Code2, PlusCircle, FolderCode, Sparkles } from "lucide-react";

const NavBar = () => {
  const pastes = useSelector((state) => state.pastes?.pastes ?? []);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo & Brand */}
          <NavLink to="/" className="flex items-center gap-3 group">
            <div className="p-2.5 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-xl text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <Code2 className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
                  CodePaste
                </span>
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 rounded-full flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" /> v2.0
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium tracking-wide">
                Cloud Code & Snippet Vault
              </span>
            </div>
          </NavLink>

          {/* Nav Links */}
          <nav className="flex items-center gap-2 sm:gap-4">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                  : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/60"
                }`
              }
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Paste</span>
            </NavLink>

            <NavLink
              to="/pastes"
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                  : "text-slate-400 hover:text-slate-100 hover:bg-slate-900/60"
                }`
              }
            >
              <FolderCode className="w-4 h-4" />
              <span>My Pastes</span>
              <span className="ml-1 px-2 py-0.5 text-xs font-extrabold bg-slate-800 text-indigo-300 rounded-full border border-slate-700">
                {pastes.length}
              </span>
            </NavLink>
          </nav>

        </div>
      </div>
    </header>
  );
};

export default NavBar;
