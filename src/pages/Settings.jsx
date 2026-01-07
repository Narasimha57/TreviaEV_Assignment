"use client";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import Button from "../components/Button";
import InputField from "../components/InputFiled";

function Settings() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [fullName, setFullName] = useState("");
  const [carType, setCarType] = useState("");

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    if (userData) {
      setUser(userData);
      setFullName(userData.fullName);
      setCarType(userData.carType);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleSave = () => {
    const updatedUser = { ...user, fullName, carType };
    localStorage.setItem("user", JSON.stringify(updatedUser));

    // Update allUsers as well
    const allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
    const updatedUsers = allUsers.map((u) =>
      u.phone === user.phone ? updatedUser : u
    );
    localStorage.setItem("allUsers", JSON.stringify(updatedUsers));

    alert("Settings saved successfully!");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-rose-600/5 rounded-full blur-[100px] -z-10" />

      <NavBar onLogout={handleLogout} />

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-12 relative z-10">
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
              Settings
            </h1>
            <p className="text-slate-400 text-sm">
              Manage your profile and application preferences
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {/* Profile Section */}
          <section className="glass-card p-8">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              👤 Personal Information
            </h3>
            <div className="space-y-4">
              <InputField
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              <div>
                <label className="label-text">Select Car Model</label>
                <select
                  className="input-field mt-2 appearance-none bg-slate-900"
                  value={carType}
                  onChange={(e) => setCarType(e.target.value)}
                >
                  <option value="Tata">Tata</option>
                  <option value="MG">MG</option>
                  <option value="Citron">Citron</option>
                  <option value="Mahindra">Mahindra</option>
                  <option value="Maruti Suzuki">Maruti Suzuki</option>
                </select>
              </div>
            </div>
          </section>

          {/* Preferences Section */}
          <section className="glass-card p-8">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              🔔 Notifications
            </h3>
            <div className="space-y-4">
              {[
                { id: "charge", label: "Charging Completed", default: true },
                { id: "offers", label: "Special Offers", default: false },
                { id: "updates", label: "App Updates", default: true },
              ].map((pref) => (
                <div
                  key={pref.id}
                  className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                >
                  <span className="text-slate-300 font-medium">
                    {pref.label}
                  </span>
                  <div
                    className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${
                      pref.default ? "bg-indigo-600" : "bg-slate-800"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform ${
                        pref.default ? "translate-x-6" : "translate-x-0"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="flex justify-end gap-4 pt-4">
            <Button
              variant="secondary"
              className="!w-auto px-10"
              onClick={() => navigate("/home")}
            >
              Cancel
            </Button>
            <Button className="!w-auto px-10" onClick={handleSave}>
              Save Changes
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Settings;
