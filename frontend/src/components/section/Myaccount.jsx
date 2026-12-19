import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { toast } from "react-toastify";
import {
  User,
  Mail,
  CheckCircle2,
  ListTodo,
  Target,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  LogOut,
} from "lucide-react";
import { useTodos } from "../../hooks/useTodos";

const getStoredProfile = () => {
  try {
    const raw = localStorage.getItem("user");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const source = parsed?.others || parsed?.user || parsed;
    return {
      id: source?._id || source?.id || "",
      name: source?.username || source?.name || source?.email?.split("@")[0] || "User",
      email: source?.email || "",
    };
  } catch {
    return null;
  }
};

const Myaccount = () => {
  const navigate = useNavigate();
  const { todos } = useTodos();
  const [profile, setProfile] = useState(() => getStoredProfile());

  useEffect(() => {
    const sync = () => setProfile(getStoredProfile());
    window.addEventListener("storage", sync);
    window.addEventListener("auth-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("auth-change", sync);
    };
  }, []);

  const total = todos.length;
  const completed = todos.filter((t) => t.status === "Completed").length;
  const active = total - completed;
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("auth-change"));
    toast.info("Signed out successfully.");
    navigate("/signIn", { replace: true });
  };

  const displayName = profile?.name || "Guest User";
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/70 min-h-[calc(100vh-140px)] py-12 px-4 sm:px-6">
      <div className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full bg-[#0095FF]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 -left-20 w-72 h-72 rounded-full bg-orange-400/10 blur-3xl" />

      <div className="container mx-auto max-w-5xl relative z-10 space-y-8">
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0095FF] to-orange-500 text-white font-bold text-xl flex items-center justify-center shadow-md shadow-[#0095FF]/20 shrink-0">
                {initials || <User className="w-7 h-7" />}
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[#0095FF] text-xs font-semibold mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                  <span>Synced Account</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  {displayName}
                </h1>
                <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{profile?.email || "No email"}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/todo"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0095FF] hover:bg-[#0081E0] text-white text-sm font-semibold shadow-sm transition"
              >
                <ListTodo className="w-4 h-4" />
                <span>Open My Tasks</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-sm font-semibold transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Total Tasks</span>
              <ListTodo className="w-4 h-4 text-[#0095FF]" />
            </div>
            <p className="text-3xl font-bold text-slate-900 mt-2">{total}</p>
            <p className="text-xs text-slate-500 mt-1">{active} active remaining</p>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Completed</span>
              <CheckCircle2 className="w-4 h-4 text-orange-500" />
            </div>
            <p className="text-3xl font-bold text-orange-500 mt-2">{completed}</p>
            <p className="text-xs text-slate-500 mt-1">{rate}% overall completion</p>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>MongoDB Sync</span>
              <ShieldCheck className="w-4 h-4 text-[#0095FF]" />
            </div>
            <p className="text-lg font-bold text-[#0095FF] mt-2">Active</p>
            <p className="text-xs text-slate-500 mt-1 truncate">ID: {profile?.id || "N/A"}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Myaccount;