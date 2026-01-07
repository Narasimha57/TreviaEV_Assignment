"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputFiled.jsx";
import Button from "../components/Button.jsx";

function Login() {
  const [loginInput, setLoginInput] = useState("");
  const [showOTP, setShowOTP] = useState(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const isValidPhone = (phone) => /^\d{10}$/.test(phone);
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const userExists = () => {
    const allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
    return allUsers.some(
      (u) => u.phone === loginInput || u.email === loginInput
    );
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!loginInput.trim()) {
      setError("Please enter phone number or email");
      return;
    }

    if (!isValidPhone(loginInput) && !isValidEmail(loginInput)) {
      setError("Please enter a valid 10-digit phone number or email");
      return;
    }

    setShowOTP(true);
  };

  const handleOTPSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!otp.trim()) {
      setError("Please enter OTP");
      return;
    }

    if (otp !== "1234") {
      setError("Invalid OTP. Try 1234");
      return;
    }

    const isExisting = userExists();

    if (isExisting) {
      const allUsers = JSON.parse(localStorage.getItem("allUsers")) || [];
      const userData = allUsers.find(
        (u) => u.phone === loginInput || u.email === loginInput
      );
      localStorage.setItem("user", JSON.stringify(userData));
      navigate("/home");
    } else {
      const tempUser = { phone: loginInput, email: loginInput };
      localStorage.setItem("tempUser", JSON.stringify(tempUser));
      navigate("/profile-setup");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 -left-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-12 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl animate-pulse delay-700" />

      <div className="w-full max-w-md relative z-10 glass-card p-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/5 rounded-2xl border border-white/10 mb-4 animate-float">
            <span className="text-4xl text-white">⚡</span>
          </div>
          <h1 className="text-4xl font-display font-bold bg-linear-to-r from-indigo-400 via-white to-rose-400 bg-clip-text text-transparent mb-2">
            ChargeEV
          </h1>
          <p className="text-slate-400 font-medium">
            Powering the future of mobility
          </p>
        </div>

        {!showOTP ? (
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-display font-bold text-white mb-2">
                Welcome Back
              </h2>
              <p className="text-slate-500 text-sm">
                Please enter your details to continue
              </p>
            </div>

            <InputField
              label="Phone Number or Email"
              type="text"
              value={loginInput}
              onChange={(e) => setLoginInput(e.target.value)}
              placeholder="e.g. 9999999999 or demo@test.com"
              error={error}
            />

            <Button type="submit" className="w-full">
              Send OTP
            </Button>

            <div className="pt-4 border-t border-white/5">
              <p className="text-xs text-slate-500 text-center uppercase tracking-widest font-semibold">
                Demo Access
              </p>
              <p className="text-xs text-slate-400 text-center mt-2 px-4 py-2 bg-white/5 rounded-lg border border-white/5">
                Phone:{" "}
                <span className="text-indigo-400 font-mono">9999999999</span> |
                Email:{" "}
                <span className="text-indigo-400 font-mono">demo@test.com</span>
              </p>
            </div>
          </form>
        ) : (
          <form onSubmit={handleOTPSubmit} className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-display font-bold text-white mb-2">
                Verify OTP
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                We've sent a 4-digit code to <br />
                <span className="text-indigo-400 font-medium">
                  {loginInput}
                </span>
              </p>
            </div>

            <InputField
              label="One-Time Password"
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="Enter 4-digit OTP"
              error={error}
            />

            <div className="flex flex-col gap-3">
              <Button type="submit" className="w-full">
                Verify & Continue
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setShowOTP(false);
                  setOtp("");
                  setError("");
                }}
                className="w-full"
              >
                Go Back
              </Button>
            </div>

            <p className="text-xs text-slate-400 text-center pt-4">
              Demo OTP:{" "}
              <span className="text-indigo-400 font-mono font-bold">1234</span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default Login;
