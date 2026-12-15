import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  User,
  Mail,
  CheckCircle2,
  ListTodo,
  Target,
  Edit3,
  Save,
  X,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  LogOut,
} from "lucide-react";

const TASKS_STORAGE_KEY = "todolist_tasks_v1";
const PROFILE_STORAGE_KEY = "todolist_account_profile_v1";

const Myaccount = () => {
  // পরবর্তীতে Auth/Redux/Context থেকে আসল ইউজার সেশন যুক্ত করতে পারবে
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return {
      name: "Guest Workspace User",
      email: "guest@todolist.app",
      role: "Personal Productivity",
      dailyGoal: 5,
    };
  });

  const [draft, setDraft] = useState(profile);

  const [taskStats, setTaskStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
    rate: 0,
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(TASKS_STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      const total = Array.isArray(list) ? list.length : 0;
      const completed = Array.isArray(list)
        ? list.filter((t) => t.completed).length
        : 0;
      const active = total - completed;
      const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

      setTaskStats({ total, completed, active, rate });
    } catch {
      setTaskStats({ total: 0, completed: 0, active: 0, rate: 0 });
    }
  }, []);

  const handleEditStart = () => {
    setDraft(profile);
    setIsEditing(true);
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const cleanName = draft.name.trim();
    const cleanEmail = draft.email.trim();
    const cleanGoal = Math.max(1, Math.min(50, Number(draft.dailyGoal) || 5));

    if (!cleanName) {
      toast.warn("Please enter your display name.");
      return;
    }

    setProfile({
      ...draft,
      name: cleanName,
      email: cleanEmail || "guest@todolist.app",
      dailyGoal: cleanGoal,
    });
    setIsEditing(false);
    toast.success("Account details updated!");
  };

  const handleCancelEdit = () => {
    setDraft(profile);
    setIsEditing(false);
  };

  const handleDemoSessionToggle = () => {
    if (isLoggedIn) {
      setIsLoggedIn(false);
      toast.info("Switched back to guest mode.");
    } else {
      setIsLoggedIn(true);
      toast.success("Signed in to workspace!");
    }
  };

  const initials = profile.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const goalProgress = Math.min(
    100,
    Math.round((taskStats.completed / (profile.dailyGoal || 1)) * 100)
  );

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/70 min-h-[calc(100vh-140px)] py-12 px-4 sm:px-6">
      <ToastContainer position="top-right" autoClose={2500} />

      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full bg-[#0095FF]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 -left-20 w-72 h-72 rounded-full bg-orange-400/10 blur-3xl" />

      <div className="container mx-auto max-w-5xl relative z-10 space-y-8">
        {/* Top Profile Header Card */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Avatar */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0095FF] to-orange-500 text-white font-bold text-xl flex items-center justify-center shadow-md shadow-[#0095FF]/20 shrink-0">
                {initials || <User className="w-7 h-7" />}
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-50 border border-blue-100 text-[#0095FF] text-xs font-semibold mb-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                  <span>{isLoggedIn ? "Synced Account" : "Guest Workspace"}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  {profile.name}
                </h1>

                <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{profile.email}</span>
                </p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/todo"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0095FF] hover:bg-[#0081E0] text-white text-sm font-semibold shadow-sm shadow-[#0095FF]/20 transition active:scale-[0.98]"
              >
                <ListTodo className="w-4 h-4" />
                <span>Open My Tasks</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {!isEditing && (
                <button
                  type="button"
                  onClick={handleEditStart}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 hover:border-[#0095FF] hover:text-[#0095FF] text-sm font-semibold transition cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Total Tasks</span>
              <ListTodo className="w-4 h-4 text-[#0095FF]" />
            </div>
            <p className="text-3xl font-bold text-slate-900 mt-2">
              {taskStats.total}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {taskStats.active} active remaining
            </p>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Completed</span>
              <CheckCircle2 className="w-4 h-4 text-orange-500" />
            </div>
            <p className="text-3xl font-bold text-orange-500 mt-2">
              {taskStats.completed}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {taskStats.rate}% overall completion
            </p>
          </div>

          <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Daily Goal Target</span>
              <Target className="w-4 h-4 text-[#0095FF]" />
            </div>
            <p className="text-3xl font-bold text-[#0095FF] mt-2">
              {taskStats.completed}/{profile.dailyGoal}
            </p>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-2.5">
              <div
                className="h-full bg-gradient-to-r from-[#0095FF] to-orange-500 rounded-full transition-all duration-300"
                style={{ width: `${goalProgress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Details & Preferences Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Profile Details / Edit Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-7 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Account Details
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Personalize how your workspace identifies you and sets daily targets.
                </p>
              </div>
            </div>

            {isEditing ? (
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Display Name
                  </label>
                  <input
                    type="text"
                    value={draft.name}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-800 focus:outline-none focus:border-[#0095FF] transition"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={draft.email}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-800 focus:outline-none focus:border-[#0095FF] transition"
                    placeholder="name@example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Daily Completed Tasks Goal
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={draft.dailyGoal}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        dailyGoal: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-800 focus:outline-none focus:border-[#0095FF] transition"
                  />
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    <span>Cancel</span>
                  </button>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#0095FF] hover:bg-[#0081E0] text-white shadow-sm transition cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Changes</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="divide-y divide-slate-100 text-sm">
                <div className="py-3 flex items-center justify-between gap-4">
                  <span className="text-slate-500">Full Name</span>
                  <span className="font-semibold text-slate-800">
                    {profile.name}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <span className="text-slate-500">Email</span>
                  <span className="font-semibold text-slate-800">
                    {profile.email}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <span className="text-slate-500">Workspace Mode</span>
                  <span className="font-semibold text-[#0095FF]">
                    {profile.role}
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <span className="text-slate-500">Daily Target</span>
                  <span className="font-semibold text-orange-600">
                    {profile.dailyGoal} tasks / day
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Sync Status & Account Access */}
          <div className="lg:col-span-5 bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Data &amp; Sync Status
                </h2>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {isLoggedIn
                    ? "Your profile preferences are active. Connect your backend API next to sync tasks across devices in real time."
                    : "Your tasks and profile settings are currently stored locally in this browser. Sign in or create an account when you connect cloud sync."}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-slate-800">Storage Key Active</p>
                <p className="font-mono text-[11px] text-slate-500">
                  {TASKS_STORAGE_KEY}
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              {!isLoggedIn ? (
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <Link
                    to="/signIn"
                    className="flex-1 text-center px-4 py-2.5 rounded-xl bg-[#0095FF] hover:bg-[#0081E0] text-white text-xs font-semibold transition"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signUp"
                    className="flex-1 text-center px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold transition"
                  >
                    Create Account
                  </Link>
                </div>
              ) : null}

              <button
                type="button"
                onClick={handleDemoSessionToggle}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 text-xs font-semibold transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>
                  {isLoggedIn ? "Switch to Guest Mode" : "Preview Signed-In State"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Myaccount;