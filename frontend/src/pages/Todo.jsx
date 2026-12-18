import React, { useMemo, useRef, useState } from "react";
import { toast } from "react-toastify";
import { ListTodo, Plus, Search, Sparkles, X } from "lucide-react";
import { useTodos } from "../hooks/useTodos";
import TodoCards from "../components/HelperSection/TodoCards";

const Todo = () => {
  const {
    todos,
    loading,
    submitting,
    createTodo,
    updateTodo,
    toggleTodoStatus,
    deleteTodo,
    clearCompletedTodos,
  } = useTodos();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const formRef = useRef(null);
  const titleInputRef = useRef(null);

  const totalCount = todos.length;
  const activeCount = todos.filter((item) => item.status !== "Completed").length;
  const completedCount = todos.filter(
    (item) => item.status === "Completed"
  ).length;
  const completionRate =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle) {
      toast.warn("Please enter a task title first.");
      titleInputRef.current?.focus();
      return;
    }

    const ok = await createTodo({
      title: cleanTitle,
      description: cleanDescription,
      priority,
    });

    if (ok) {
      setTitle("");
      setDescription("");
      setPriority("Medium");
    }
  };

  const filteredTodos = useMemo(() => {
    return todos.filter((item) => {
      const matchesTab =
        filter === "All"
          ? true
          : filter === "Active"
          ? item.status !== "Completed"
          : item.status === "Completed";

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.priority || "").toLowerCase().includes(q);

      return matchesTab && matchesSearch;
    });
  }, [todos, filter, searchQuery]);

  return (
    <section className="relative overflow-hidden min-h-[calc(100vh-80px)] bg-gradient-to-b from-sky-50/50 via-white to-slate-50/90 py-8 sm:py-10">
      {/* Subtle Home-Style Blue & Orange Glow */}
      <div className="pointer-events-none absolute -top-24 right-10 h-80 w-80 rounded-full bg-[#0095FF]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-12 -left-16 h-72 w-72 rounded-full bg-orange-400/10 blur-3xl" />

      {/* Navbar-aligned wide container */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top Hero & Stats Banner */}
        <div className="mb-7 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0095FF]/10 px-3 py-1 text-xs font-semibold text-[#0095FF] ring-1 ring-inset ring-[#0095FF]/20">
                <ListTodo className="h-3.5 w-3.5 text-orange-500" />
                Workspace Tasks
              </div>

              <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Plan, Focus &amp; Ship Your{" "}
                <span className="text-[#0095FF]">Daily Todos</span>
              </h1>

              <p className="mt-1.5 text-sm text-slate-500">
                Keep your priorities clear, update progress in one click, and stay
                on top of every task.
              </p>

              {/* Progress Bar */}
              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-slate-600">
                    <Sparkles className="h-3.5 w-3.5 text-orange-500" />
                    Completion Progress
                  </span>
                  <span className="text-[#0095FF]">{completionRate}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0095FF] to-orange-500 transition-all duration-300"
                    style={{ width: `${completionRate}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Summary Counters */}
            <div className="grid grid-cols-3 gap-3 sm:min-w-[360px]">
              <div className="rounded-xl border border-[#0095FF]/20 bg-[#0095FF]/5 px-4 py-3 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0095FF]">
                  Total
                </p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {totalCount}
                </p>
              </div>
              <div className="rounded-xl border border-orange-200 bg-orange-50/70 px-4 py-3 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-orange-600">
                  Active
                </p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {activeCount}
                </p>
              </div>
              <div className="rounded-xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-700">
                  Done
                </p>
                <p className="mt-1 text-xl font-bold text-slate-900">
                  {completedCount}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Create Todo Form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mb-7 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition sm:p-6"
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Task Title
              </label>
              <input
                ref={titleInputRef}
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Finalize dashboard layout"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-[#0095FF] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0095FF]/10"
              />
            </div>

            <div className="lg:col-span-4">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Description / Note
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add helpful context or next steps..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-[#0095FF] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0095FF]/10"
              />
            </div>

            <div className="lg:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-sm font-medium text-slate-800 transition focus:border-[#0095FF] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0095FF]/10"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0095FF] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#0095FF]/20 transition hover:bg-[#0081E0] disabled:opacity-60 active:scale-[0.99] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                {submitting ? "Saving..." : "Add Task"}
              </button>
            </div>
          </div>
        </form>

        {/* Filter Tabs, Search & Clear Completed */}
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
              {["All", "Active", "Completed"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    filter === tab
                      ? "bg-[#0095FF] text-white shadow-2xs"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={clearCompletedTodos}
                className="rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-2 text-xs font-semibold text-orange-600 transition hover:bg-orange-100 cursor-pointer"
              >
                Clear Completed ({completedCount})
              </button>
            )}
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tasks or priority..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-8 pl-9 text-sm text-slate-800 placeholder:text-slate-400 shadow-2xs transition focus:border-[#0095FF] focus:outline-none focus:ring-4 focus:ring-[#0095FF]/10"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <span className="text-xs font-medium text-slate-500">
              {loading
                ? "Syncing..."
                : `Showing ${filteredTodos.length} of ${todos.length}`}
            </span>
          </div>
        </div>

        {/* Todo Cards Grid */}
        {filteredTodos.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 py-16 text-center">
            <p className="text-base font-semibold text-slate-800">
              No matching tasks found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try another search keyword, switch filter tabs, or create a new
              task above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredTodos.map((todo) => (
              <TodoCards
                key={todo.id}
                todo={todo}
                onToggleStatus={toggleTodoStatus}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Todo;