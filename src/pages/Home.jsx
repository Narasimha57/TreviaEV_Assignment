"use client";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import NavBar from "../components/NavBar";

function Home() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch (e) {
      return null;
    }
  });
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-rose-600/5 rounded-full blur-[100px] -z-10" />

      <NavBar onLogout={handleLogout} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 relative z-10">
        {/* Profile Section */}
        <section className="glass-card p-8 md:p-12 mb-12 relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Welcome back,{" "}
              <span className="bg-linear-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                {user.fullName}
              </span>
              ! 👋
            </h1>
            <div className="flex items-center gap-3 text-slate-400">
              <span className="badge badge-primary">Car Model</span>
              <span className="text-lg font-medium text-white">
                {user.carType}
              </span>
            </div>
          </div>
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 p-8 text-8xl opacity-10 select-none">
            ⚡
          </div>
        </section>

        {/* Features Grid */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-display font-bold">
              Quick Access
            </h2>
            <div className="h-px flex-1 mx-6 bg-white/10 hidden md:block" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: "cpo",
                title: "Find CPO",
                desc: "Locate nearby charging points instantly.",
                icon: "🔌",
                action: () => navigate("/find-cpo"),
                label: "Explore",
              },
              {
                id: "sessions",
                title: "Sessions",
                desc: "Track your charging history & costs.",
                icon: "📊",
                action: () => navigate("/sessions"),
                label: "View History",
              },
              {
                id: "payments",
                title: "Payments",
                desc: "Securely manage your billing methods.",
                icon: "💳",
                action: () => navigate("/payments"),
                label: "Manage",
              },
              {
                id: "settings",
                title: "Settings",
                desc: "Configure your profile & preferences.",
                icon: "⚙️",
                action: () => navigate("/settings"),
                label: "Settings",
              },
            ].map((feature) => (
              <div
                key={feature.id}
                className="glass-card glass-card-hover p-6 flex flex-col group"
              >
                <div className="w-14 h-14 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20 transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 text-sm mb-6 flex-1 leading-relaxed">
                  {feature.desc}
                </p>
                <Button
                  onClick={feature.action}
                  variant={feature.id === "cpo" ? "primary" : "secondary"}
                  className="w-full text-sm py-2.5"
                >
                  {feature.label}
                </Button>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Home;
