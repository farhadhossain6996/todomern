import React, { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Circle,
  Flag,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

const priorityStyles = {
  High: "bg-orange-50 text-orange-600 ring-1 ring-inset ring-orange-200",
  Medium: "bg-[#0095FF]/10 text-[#0095FF] ring-1 ring-inset ring-[#0095FF]/25",
  Low: "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200",
};

const TodoCards = ({ todo, onToggleStatus, onUpdate, onDelete }) => {
  const isCompleted = todo.status === "Completed";
  const currentPriority = todo.priority || "Medium";

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description);
  const [editPriority, setEditPriority] = useState(currentPriority);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEditing) {
      setEditTitle(todo.title);
      setEditDescription(todo.description);
      setEditPriority(todo.priority || "Medium");
    }
  }, [todo, isEditing]);

  const handleSave = async () => {
    const cleanTitle = editTitle.trim();
    const cleanDescription = editDescription.trim();
    if (!cleanTitle && !cleanDescription) return;

    try {
      setSaving(true);
      const ok = await onUpdate(todo.id, {
        title: cleanTitle || "Untitled Task",
        description: cleanDescription || "No extra notes added.",
        priority: editPriority,
        status: todo.status,
      });
      if (ok !== false) {
        setIsEditing(false);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setEditPriority(currentPriority);
  };

  return (
    <div className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition duration-200 hover:-translate-y-0.5 hover:border-[#0095FF]/40 hover:shadow-md">
      {isEditing ? (
        <div className="space-y-2.5">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Task title..."
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-800 transition focus:border-[#0095FF] focus:outline-none"
          />
          <textarea
            rows={3}
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            placeholder="Task details..."
            className="w-full resize-none rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-600 transition focus:border-[#0095FF] focus:outline-none"
          />
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition focus:border-[#0095FF] focus:outline-none"
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      ) : (
        <div className="min-w-0">
          <div className="flex min-w-0 items-start justify-between gap-2.5">
            <button
              type="button"
              onClick={() => onToggleStatus(todo.id)}
              className="flex min-w-0 flex-1 items-start gap-2.5 text-left cursor-pointer"
            >
              {isCompleted ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0095FF]" />
              ) : (
                <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-400 transition group-hover:text-[#0095FF]" />
              )}
              <span
                className={`min-w-0 flex-1 text-base font-bold leading-snug [overflow-wrap:anywhere] transition ${
                  isCompleted ? "line-through text-slate-400" : "text-slate-800"
                }`}
              >
                {todo.title}
              </span>
            </button>

            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                isCompleted
                  ? "bg-[#0095FF]/10 text-[#0095FF] ring-1 ring-inset ring-[#0095FF]/20"
                  : "bg-orange-50 text-orange-600 ring-1 ring-inset ring-orange-200"
              }`}
            >
              {todo.status}
            </span>
          </div>

          {todo.description && (
            <p
              className={`mt-2.5 pl-7.5 whitespace-pre-line [overflow-wrap:anywhere] text-sm leading-relaxed ${
                isCompleted ? "line-through text-slate-400" : "text-slate-600"
              }`}
            >
              {todo.description}
            </p>
          )}
        </div>
      )}

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
        <span
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
            priorityStyles[currentPriority] || priorityStyles.Medium
          }`}
        >
          <Flag className="h-3 w-3" />
          {currentPriority}
        </span>

        <div className="flex items-center gap-1.5">
          {isEditing ? (
            <>
              <button
                type="button"
                disabled={saving}
                onClick={handleSave}
                className="inline-flex items-center gap-1 rounded-lg bg-[#0095FF] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0081E0] disabled:opacity-60 cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" />
                <span>{saving ? "Saving..." : "Save"}</span>
              </button>

              <button
                type="button"
                onClick={handleCancel}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                <span>Cancel</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0095FF] transition hover:bg-[#0095FF]/10 cursor-pointer"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Update</span>
              </button>

              <button
                type="button"
                onClick={() => onDelete(todo.id)}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-red-500 transition hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Delete</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoCards;