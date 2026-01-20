import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api.js";
import toast from "react-hot-toast";
import { LogIn, Mail, Lock, Hash } from "lucide-react";

const LoginPage = () => {
  const [isAdmin, setIsAdmin] = useState(true);
  const [email, setEmail] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = {
        password,
      };
      if (isAdmin) {
        payload.email = email;
      } else {
        payload.rollNumber = rollNumber;
      }
      const res = await api.post("/auth/login", payload);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.success(`Welcome back, ${res.data.user.name}!`);

      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/student");
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Login failed";
      toast.error(errorMsg);
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-10 md:flex-row md:gap-12">
        {/* Left marketing panel */}
        <div className="mb-10 max-w-md md:mb-0">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-xs font-bold text-white">
              AMS
            </div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-blue-700">
              Attendance Management System
            </p>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Track classes with a{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              clean & simple
            </span>{" "}
            dashboard.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Teachers can manage classes and mark daily attendance in seconds.
            Students get a clear, subject-wise breakdown of their attendance.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-3">
              <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <span>Secure login for admins and students using JWT.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <span>Subject-wise attendance percentages at a glance.</span>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                <div className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <span>Optimised for desktop and tablet use.</span>
            </li>
          </ul>
        </div>

        {/* Right login card */}
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-xl backdrop-blur">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-blue-100 p-2">
                  <LogIn className="h-4 w-4 text-blue-600" />
                </div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Sign in to your workspace
                </h2>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-slate-500">
                {isAdmin ? "Admin / Teacher" : "Student"}
              </span>
            </div>

            <div className="mb-5 flex rounded-full bg-slate-100 p-1 text-xs font-medium text-slate-600">
              <button
                type="button"
                className={`flex-1 rounded-full px-3 py-1.5 transition ${
                  isAdmin
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
                onClick={() => setIsAdmin(true)}
              >
                Admin / Teacher
              </button>
              <button
                type="button"
                className={`flex-1 rounded-full px-3 py-1.5 transition ${
                  !isAdmin
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-slate-500 hover:text-slate-700"
                }`}
                onClick={() => setIsAdmin(false)}
              >
                Student
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isAdmin ? (
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-600">
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-600">
                    <Hash className="h-3.5 w-3.5" />
                    Roll Number
                  </label>
                  <input
                    type="text"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                    value={rollNumber}
                    onChange={(e) => setRollNumber(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="space-y-1.5">
                <label className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-slate-600">
                  <Lock className="h-3.5 w-3.5" />
                  Password
                </label>
                <input
                  type="password"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <div className="rounded-md bg-red-50 px-3 py-2 text-xs text-red-700 ring-1 ring-red-100">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Signing in...
                  </>
                ) : (
                  <>
                    <LogIn className="h-4 w-4" />
                    Sign In
                  </>
                )}
              </button>
            </form>

            <p className="mt-4 text-[11px] text-slate-500">
              Tip: As an admin, sign in with your registered email. As a
              student, use your roll number and password given by your teacher.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
