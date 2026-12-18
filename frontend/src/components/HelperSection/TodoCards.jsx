import React, { useState } from "react";
import api from "../api/axios";
import { Trash2, SquarePen, Check, X, Circle } from "lucide-react";

const TodoCards = ({
  id,
  title,
  body,
  completed = false,
  onToggleComplete,
  onDelete,
  onUpdate,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const [editBody, setEditBody] = useState(body);

  const handleSave = () => {
    const cleanTitle = editTitle.trim();
    const cleanBody = editBody.trim();
    if (!cleanTitle && !cleanBody) return;

    onUpdate(id, {
      title: cleanTitle || "Untitled Task",
      body: cleanBody,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditTitle(title);
    setEditBody(body);
  };

  return (
    <div
      className={`group p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
        completed
          ? "bg-slate-50/90 border-slate-200/80"
          : "bg-white border-slate-200/90 shadow-2xs hover:shadow-md hover:border-[#0095FF]/40"
      }`}
    >
      {isEditing ? (
        /* Edit Mode */
        <div className="space-y-2.5">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Task title..."
            className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#0095FF] transition"
          />
          <textarea
            rows={3}
            value={editBody}
            onChange={(e) => setEditBody(e.target.value)}
            placeholder="Task details..."
            className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm text-slate-600 focus:outline-none focus:border-[#0095FF] resize-none transition"
          />
        </div>
      ) : (
        /* Normal View */
        <div>
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-start gap-2.5 min-w-0">
              {onToggleComplete && (
                <button
                  type="button"
                  onClick={() => onToggleComplete(id)}
                  aria-label={completed ? "Mark as active" : "Mark as completed"}
                  className="mt-0.5 shrink-0 cursor-pointer transition-transform active:scale-90"
                >
                  {completed ? (
                    <span className="w-5 h-5 rounded-full bg-[#0095FF] text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 hover:text-[#0095FF] transition-colors" />
                  )}
                </button>
              )}

              {title && (
                <h3
                  className={`text-base font-bold break-words leading-snug transition ${
                    completed
                      ? "line-through text-slate-400"
                      : "text-slate-800"
                  }`}
                >
                  {title}
                </h3>
              )}
            </div>

            <span
              className={`shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                completed
                  ? "bg-blue-50 text-[#0095FF]"
                  : "bg-orange-50 text-orange-600"
              }`}
            >
              {completed ? "Done" : "Active"}
            </span>
          </div>

          {body && (
            <p
              className={`text-sm mt-2.5 pl-7 whitespace-pre-line break-words leading-relaxed ${
                completed ? "line-through text-slate-400" : "text-slate-600"
              }`}
            >
              {body}
            </p>
          )}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-3 mt-4 pt-3 border-t border-slate-100">
        {isEditing ? (
          <>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0095FF] hover:bg-[#0081E0] text-white transition cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save</span>
            </button>

            <button
              type="button"
              onClick={handleCancel}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Cancel</span>
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#0095FF] hover:bg-blue-50 transition cursor-pointer"
            >
              <SquarePen className="w-3.5 h-3.5" />
              <span>Update</span>
            </button>

            <button
              type="button"
              onClick={() => onDelete(id)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-500 hover:bg-red-50 transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoCards;