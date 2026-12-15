import React from "react";
import { Link } from "react-router";
import {
  Sparkles,
  Zap,
  Target,
  Smartphone,
  PlusCircle,
  CheckSquare,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Zap,
      iconBg: "bg-orange-50 text-orange-500",
      title: "Fast & Distraction-Free",
      description:
        "Add tasks, notes, and priorities in seconds without clutter slowing down your workflow.",
    },
    {
      icon: Target,
      iconBg: "bg-blue-50 text-[#0095FF]",
      title: "Clear Daily Focus",
      description:
        "Keep your most important goals front and center so you always know what comes next.",
    },
    {
      icon: Smartphone,
      iconBg: "bg-orange-50 text-orange-500",
      title: "Responsive Across Devices",
      description:
        "Designed to look sharp and work smoothly on mobile screens, tablets, and wide desktops.",
    },
  ];

  const steps = [
    {
      step: "01",
      icon: PlusCircle,
      title: "Capture Your Tasks",
      text: "Write down a quick task title and expand notes whenever you need extra context.",
    },
    {
      step: "02",
      icon: CheckSquare,
      title: "Update & Stay on Track",
      text: "Edit details as plans shift or clear out finished items to keep your board clean.",
    },
    {
      step: "03",
      icon: TrendingUp,
      title: "Build Daily Momentum",
      text: "Turn small daily check-offs into steady progress on personal and project goals.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/70 py-14 px-4 sm:px-6">
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full bg-[#0095FF]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 -left-20 w-72 h-72 rounded-full bg-orange-400/10 blur-3xl" />

      <div className="container mx-auto max-w-6xl relative z-10 space-y-16">
        {/* Hero / Mission Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-[#0095FF] text-xs font-semibold mb-5">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>About TodoList</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.15]">
            Built to make everyday planning{" "}
            <span className="text-[#0095FF]">simple and calm</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            TodoList helps you turn scattered ideas and busy schedules into clear
            daily actions—with a clean interface that stays out of your way while
            you get work done.
          </p>
        </div>

        {/* Highlights / Stats Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm">
          <div className="text-center sm:text-left sm:border-r sm:border-slate-100 sm:pr-6">
            <p className="text-2xl sm:text-3xl font-bold text-[#0095FF]">100%</p>
            <p className="text-sm font-semibold text-slate-800 mt-1">
              Clean &amp; Focused UI
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Zero unnecessary menus or noise
            </p>
          </div>

          <div className="text-center sm:text-left sm:border-r sm:border-slate-100 sm:px-6">
            <p className="text-2xl sm:text-3xl font-bold text-orange-500">
              Instant
            </p>
            <p className="text-sm font-semibold text-slate-800 mt-1">
              Add, Edit &amp; Manage
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Smooth task updates whenever plans change
            </p>
          </div>

          <div className="text-center sm:text-left sm:pl-6">
            <p className="text-2xl sm:text-3xl font-bold text-slate-900">
              Anytime
            </p>
            <p className="text-sm font-semibold text-slate-800 mt-1">
              Mobile to Desktop Ready
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              Consistent experience on every screen
            </p>
          </div>
        </div>

        {/* Why Use TodoList Cards */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Designed around how you work
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Thoughtful details that keep your tasks organized without extra
                effort.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200/90 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-[#0095FF]/40 transition-all"
                >
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-4 ${item.iconBg}`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="max-w-xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              How it works in three steps
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Go from a blank mind to an organized checklist in moments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((item) => {
              const StepIcon = item.icon;
              return (
                <div
                  key={item.step}
                  className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-blue-50 text-[#0095FF]">
                      STEP {item.step}
                    </span>
                    <StepIcon className="w-5 h-5 text-orange-500" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-8 sm:p-10 shadow-lg shadow-slate-200/50 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Ready to bring order to your day?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">
              Jump straight into your task list or create an account to get
              started.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto shrink-0">
            <Link
              to="/todo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0095FF] hover:bg-[#0081E0] text-white text-sm font-semibold shadow-md shadow-[#0095FF]/20 transition active:scale-[0.98]"
            >
              <span>Open My Todos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/signUp"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 hover:border-[#0095FF] hover:text-[#0095FF] text-sm font-semibold transition"
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;