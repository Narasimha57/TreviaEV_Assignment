"use client";

import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import Button from "../components/Button";

function Sessions() {
  const navigate = useNavigate();

  const sessions = [
    {
      id: 1,
      date: "Oct 24, 2023",
      location: "Downtown Charging Hub",
      duration: "45 mins",
      energy: "32.5 kWh",
      cost: "₹260",
      status: "Completed",
    },
    {
      id: 2,
      date: "Oct 21, 2023",
      location: "Mall Charging Station",
      duration: "1h 10 mins",
      energy: "52.0 kWh",
      cost: "₹364",
      status: "Completed",
    },
    {
      id: 3,
      date: "Oct 18, 2023",
      location: "Airport Terminal Charger",
      duration: "30 mins",
      energy: "21.5 kWh",
      cost: "₹215",
      status: "Completed",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-rose-600/5 rounded-full blur-[100px] -z-10" />

      <NavBar onLogout={handleLogout} />

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12 relative z-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <Button
            onClick={() => navigate("/home")}
            variant="secondary"
            className="!w-12 !h-12 !p-0 rounded-full flex items-center justify-center text-xl"
          >
            ←
          </Button>
          <div>
            <h1 className="text-3xl font-display font-bold text-white">
              Charging Sessions
            </h1>
            <p className="text-slate-400 text-sm">
              Your recent charging activity and history
            </p>
          </div>
        </div>

        {/* Sessions List */}
        <div className="grid gap-6">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="glass-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-white/[0.05] transition-colors"
            >
              <div className="flex gap-5">
                <div className="w-14 h-14 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center text-2xl shrink-0">
                  📊
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">
                    {session.location}
                  </h3>
                  <p className="text-slate-500 text-sm">{session.date}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">
                    Duration
                  </p>
                  <p className="text-white font-medium">{session.duration}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">
                    Energy
                  </p>
                  <p className="text-white font-medium">{session.energy}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">
                    Cost
                  </p>
                  <p className="text-indigo-400 font-bold">{session.cost}</p>
                </div>
              </div>

              <div className="self-end md:self-center">
                <span className="badge badge-primary !bg-green-500/10 !text-green-400 !border-green-500/20">
                  {session.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Sessions;
