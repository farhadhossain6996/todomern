import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, CheckCircle2, Circle, Sparkles, ShieldCheck, Zap } from "lucide-react";

export default function Hero() {
  // ডেমো ইন্টারঅ্যাক্টিভ টাস্ক প্রিভিউর জন্য স্টেট
  const [previewTasks, setPreviewTasks] = useState([
    { id: 1, title: "Finish React & Tailwind Todo UI", tag: "Development", done: true },
    { id: 2, title: "Connect Express & MongoDB API", tag: "Backend", done: false },
    { id: 3, title: "Review daily goals before 6 PM", tag: "Personal", done: false },
  ]);

  const togglePreviewTask = (id) => {
    setPreviewTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/70 min-h-[calc(100vh-70px)] flex items-center py-14 px-4 sm:px-6">
      {/* Subtle Background Decorative Glow */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#0095FF]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-80 h-80 rounded-full bg-orange-400/10 blur-3xl" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content Area */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#0095FF] text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>Simple, Fast & Distraction-Free Task Manager</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.15] tracking-tight text-slate-900">
              Organize your{" "}
              <span className="text-[#0095FF]">work and life</span>, finally.
            </h1>

            {/* Subtitle */}
            <p className="mx-auto lg:mx-0 mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
              Become focused, organized, and calm with{" "}
              <span className="font-semibold text-slate-800">TodoList</span>. 
              Capture tasks in seconds, track your daily progress, and get things done effortlessly.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <Link
                to="/todo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0095FF] hover:bg-[#0081E0] active:scale-[0.99] text-white text-sm sm:text-base font-semibold shadow-lg shadow-[#0095FF]/25 transition-all"
              >
                <span>Start Organizing Free</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/signUp"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 hover:border-[#0095FF] hover:text-[#0095FF] text-sm sm:text-base font-semibold transition-all"
              >
                Create Account
              </Link>
            </div>

            {/* Trust / Feature Highlights */}
            <div className="mt-8 pt-6 border-t border-slate-200/70 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs sm:text-sm text-slate-500">
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-orange-500" />
                <span>Instant Task Sync</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0095FF]" />
                <span>Free Forever Plan</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Preview Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-md bg-white border border-slate-200/90 rounded-3xl shadow-xl shadow-slate-200/60 p-6">
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-800">Today&apos;s Focus</h3>
                  <p className="text-xs text-slate-400">Click any task to try it out</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-semibold">
                  {previewTasks.filter((t) => t.done).length}/{previewTasks.length} Done
                </span>
              </div>

              {/* Interactive Demo Tasks */}
              <div className="mt-4 space-y-2.5">
                {previewTasks.map((task) => (
                  <div
                    key={task.id}
                    onClick={() => togglePreviewTask(task.id)}
                    className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer select-none ${
                      task.done
                        ? "bg-slate-50/80 border-slate-200/70"
                        : "bg-white border-slate-200 hover:border-[#0095FF] hover:shadow-xs"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {task.done ? (
                        <CheckCircle2 className="w-5 h-5 text-[#0095FF] shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 shrink-0" />
                      )}
                      <span
                        className={`text-sm font-medium transition ${
                          task.done
                            ? "line-through text-slate-400"
                            : "text-slate-700"
                        }`}
                      >
                        {task.title}
                      </span>
                    </div>

                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-500">
                      {task.tag}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Mini Prompt Bar */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span>Ready to add your own tasks?</span>
                <Link
                  to="/todo"
                  className="text-[#0095FF] font-semibold hover:underline"
                >
                  Open Todo App →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}