"use client";

import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import Button from "../components/Button";

function Payments() {
  const navigate = useNavigate();

  const transactions = [
    {
      id: 1,
      type: "Top Up",
      date: "Oct 24, 2023",
      amount: "+₹1000",
      status: "Success",
    },
    {
      id: 2,
      type: "Session Payment",
      date: "Oct 24, 2023",
      amount: "-₹260",
      status: "Success",
    },
    {
      id: 3,
      type: "Session Payment",
      date: "Oct 21, 2023",
      amount: "-₹364",
      status: "Success",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-600/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px] -z-10" />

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
              Payments & Wallet
            </h1>
            <p className="text-slate-400 text-sm">
              Manage your funds and billing history
            </p>
          </div>
        </div>

        {/* Wallet Card */}
        <section className="glass-card p-10 mb-12 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-slate-400 text-sm font-semibold uppercase tracking-widest mb-2">
              Total Balance
            </p>
            <h2 className="text-5xl font-display font-bold text-white mb-8">
              ₹1,440.00
            </h2>
            <div className="flex flex-wrap gap-4">
              <Button className="!w-auto px-8">Add Money</Button>
              <Button variant="secondary" className="!w-auto px-8">
                Manage Cards
              </Button>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-10 text-9xl opacity-10 select-none">
            💳
          </div>
        </section>

        {/* Transaction History */}
        <section>
          <h3 className="text-xl font-bold text-white mb-6">
            Recent Transactions
          </h3>
          <div className="grid gap-4">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="glass-card p-5 flex items-center justify-between hover:bg-white/[0.05] transition-colors"
              >
                <div className="flex gap-4 items-center">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                      tx.type === "Top Up"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-white/5 text-slate-400"
                    }`}
                  >
                    {tx.type === "Top Up" ? "↑" : "↓"}
                  </div>
                  <div>
                    <p className="font-bold text-white">{tx.type}</p>
                    <p className="text-slate-500 text-xs">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`font-bold ${
                      tx.amount.startsWith("+")
                        ? "text-green-400"
                        : "text-white"
                    }`}
                  >
                    {tx.amount}
                  </p>
                  <p className="text-[10px] text-green-500/80 font-bold uppercase tracking-widest">
                    {tx.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Payments;
