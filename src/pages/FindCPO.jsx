"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import Button from "../components/Button";

function FindCPO() {
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState(null);

  const chargePoints = [
    {
      id: 1,
      name: "Downtown Charging Hub",
      location: "123 Main Street",
      distance: "0.5 km",
      available: 5,
      price: "₹8/kWh",
      rating: 4.5,
    },
    {
      id: 2,
      name: "Airport Terminal Charger",
      location: "Near Airport Road",
      distance: "2.3 km",
      available: 2,
      price: "₹10/kWh",
      rating: 4.0,
    },
    {
      id: 3,
      name: "Mall Charging Station",
      location: "Phoenix Mall",
      distance: "1.2 km",
      available: 8,
      price: "₹7/kWh",
      rating: 4.8,
    },
    {
      id: 4,
      name: "Tech Park Charger",
      location: "IT Park Building",
      distance: "3.1 km",
      available: 3,
      price: "₹9/kWh",
      rating: 4.3,
    },
    {
      id: 5,
      name: "Hospital Charging Point",
      location: "Central Hospital",
      distance: "1.8 km",
      available: 1,
      price: "₹8/kWh",
      rating: 3.9,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-rose-600/5 rounded-full blur-[100px] -z-10" />

      <NavBar onLogout={handleLogout} />

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate("/home")}
              variant="secondary"
              className="!w-12 !h-12 !p-0 rounded-full flex items-center justify-center text-xl"
            >
              ←
            </Button>
            <div>
              <h1 className="text-3xl font-display font-bold text-white">
                Find Charging Points
              </h1>
              <p className="text-slate-400 text-sm">
                Discover and book available ports near you
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 glass-card border-none bg-white/5 rounded-full text-sm text-slate-300">
            <span className="text-indigo-400">📍</span> Bengaluru, KA
          </div>
        </div>

        {/* Charge Points List */}
        <div className="grid gap-6">
          {chargePoints.map((point) => (
            <div
              key={point.id}
              className={`glass-card overflow-hidden transition-all duration-500 ${
                expandedId === point.id
                  ? "ring-2 ring-indigo-500/50"
                  : "hover:bg-white/[0.07]"
              }`}
            >
              <div
                className="p-6 cursor-pointer"
                onClick={() =>
                  setExpandedId(expandedId === point.id ? null : point.id)
                }
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex gap-5">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center text-3xl shrink-0 group-hover:scale-110 transition-transform">
                      ⚡
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">
                        {point.name}
                      </h3>
                      <p className="text-slate-400 text-sm flex items-center gap-1.5">
                        <span className="text-rose-400 opacity-70">📍</span>{" "}
                        {point.location}
                      </p>
                      <div className="flex items-center gap-2 mt-3">
                        <span className="text-yellow-400 text-xs text-nowrap">
                          ⭐ {point.rating}
                        </span>
                        <div className="w-1 h-1 bg-slate-700 rounded-full" />
                        <span className="text-slate-500 text-xs">
                          Very Popular
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end md:self-center">
                    <div className="flex flex-col items-end gap-1">
                      <span className="badge badge-primary !bg-indigo-500/20">
                        {point.distance}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          point.available > 0
                            ? "text-green-400"
                            : "text-rose-400"
                        }`}
                      >
                        {point.available} Available Now
                      </span>
                    </div>
                    <div
                      className="w-10 h-10 flex items-center justify-center text-slate-600 transition-transform duration-300"
                      style={{
                        transform:
                          expandedId === point.id
                            ? "rotate(180deg)"
                            : "rotate(0deg)",
                      }}
                    >
                      ▼
                    </div>
                  </div>
                </div>
              </div>

              {/* Expandable Details */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  expandedId === point.id
                    ? "max-h-[300px] opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-8 pb-8 pt-2 border-t border-white/5 bg-white/[0.02]">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 mb-6">
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                        Pricing
                      </p>
                      <p className="text-white font-medium">{point.price}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                        Power
                      </p>
                      <p className="text-white font-medium">60 kW (DC)</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                        Connector
                      </p>
                      <p className="text-white font-medium">CCS2</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
                        Status
                      </p>
                      <p className="text-green-400 font-bold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                        Online
                      </p>
                    </div>
                  </div>
                  <Button className="w-full md:w-auto md:px-12 py-3">
                    Book This Station
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default FindCPO;
