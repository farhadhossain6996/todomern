import React from "react";
import { Trash2 } from "lucide-react";

const TodoCards = ({ id, title, body, onDelete }) => {
  return (
    <div className="p-4 bg-white border border-gray-200 rounded-xl shadow-sm flex flex-col justify-between">
      <div>
        {title && (
          <h3 className="text-lg font-semibold text-gray-800 break-words">
            {title}
          </h3>
        )}
        {body && (
          <p className="text-sm text-gray-600 mt-1.5 whitespace-pre-line break-words">
            {body}
          </p>
        )}
      </div>

      <div className="flex justify-end mt-4 pt-2 border-t border-gray-100">
        <button
          type="button"
          onClick={() => onDelete(id)}
          className="flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-700 cursor-pointer"
        >
          <Trash2 size={15} />
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoCards;