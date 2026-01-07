"use client";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputFiled.jsx";
import Button from "../components/Button.jsx";

function ProfileSetup() {
  const [fullName, setFullName] = useState("");
  const [carType, setCarType] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const tempUser = localStorage.getItem("tempUser");
    const user = localStorage.getItem("user");

    if (user) {
      navigate("/home");
    } else if (!tempUser) {
      navigate("/login");
    }
  }, [navigate]);

  const carTypes = ["Tata", "MG", "Citron", "Mahindra", "Maruti Suzuki"];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim()) {
      setError("Please enter your full name");
      return;
    }

    if (!carType) {
      setError("Please select a car type");
      return;
    }

    const tempUser = JSON.parse(localStorage.getItem("tempUser"));

    const userData = {
      id: Date.now(),
      fullName,
      carType,
      phone: tempUser.phone,
      email: tempUser.email,
      createdAt: new Date().toISOString(),
    };

    const allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
    allUsers.push(userData);
    localStorage.setItem("allUsers", JSON.stringify(allUsers));

    localStorage.setItem("user", JSON.stringify(userData));
    localStorage.removeItem("tempUser");

    navigate("/home");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 -right-12 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -left-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-700" />

      <div className="w-full max-w-md relative z-10 glass-card p-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/5 rounded-2xl border border-white/10 mb-4 animate-float">
            <span className="text-4xl text-white">👤</span>
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">
            Complete Profile
          </h1>
          <p className="text-slate-400">Help us personalize your experience</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <InputField
            label="Full Name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="How should we call you?"
            error={error && !fullName ? error : ""}
          />

          <div className="space-y-1.5">
            <label htmlFor="carType" className="label-text">
              Car Model
            </label>
            <div className="relative group">
              <select
                id="carType"
                value={carType}
                onChange={(e) => setCarType(e.target.value)}
                className={`input-field appearance-none cursor-pointer ${
                  error && !carType
                    ? "border-rose-500 focus:ring-rose-500/50"
                    : ""
                }`}
              >
                <option value="" disabled className="bg-slate-900">
                  Select your car type
                </option>
                {carTypes.map((car) => (
                  <option key={car} value={car} className="bg-slate-900">
                    {car}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 group-hover:text-white transition-colors">
                ▼
              </div>
            </div>
          </div>

          {error && <p className="error-message">{error}</p>}

          <Button type="submit" className="w-full">
            Save & Continue
          </Button>
        </form>
      </div>
    </div>
  );
}

export default ProfileSetup;
