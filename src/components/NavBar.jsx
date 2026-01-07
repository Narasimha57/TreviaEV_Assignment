"use client";

import { useNavigate } from "react-router-dom";
import Button from "./Button.jsx";

function NavBar({ onLogout }) {
  const navigate = useNavigate();
  const user = (() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch (e) {
      return null;
    }
  })();

  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-950/50 backdrop-blur-lg border-b border-white/10">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div
          className="text-2xl font-display font-bold bg-linear-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent cursor-pointer flex items-center gap-2"
          onClick={() => navigate("/home")}
        >
          <span className="text-white">⚡</span> ChargeEV
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-slate-300">
              {user?.fullName}
            </span>
          </div>
          <Button
            onClick={onLogout}
            variant="secondary"
            className="px-4 py-2 text-sm !w-auto"
          >
            Logout
          </Button>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
