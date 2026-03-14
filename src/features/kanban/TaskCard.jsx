
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";

export default function TaskCard({ task, onClick, onEdit, onDelete, onAddSubtask }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: task.id });
  const [showOptions, setShowOptions] = useState(false);
  const dropdownRef = useRef();

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowOptions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-white p-4 rounded shadow mb-3 cursor-pointer hover:shadow-md transition relative"
      onClick={(e) => { e.stopPropagation(); onClick && onClick(task); }}
    >
      <div className="flex justify-between mb-2">
        <div>
          <h3 className="font-semibold">{task.title}</h3>
          <div className="text-sm text-gray-500">Assignee: {task.assignee}</div>
          <div className="text-xs text-gray-400 mt-1">Due: {task.due}</div>
        </div>

        <div className="flex items-center gap-2 relative">
          <span
            className={`text-xs px-2 py-1 rounded ${
              task.priority === "High"
                ? "bg-red-500 text-white"
                : task.priority === "Medium"
                ? "bg-yellow-400"
                : "bg-green-400"
            }`}
          >
            {task.priority}
          </span>

          <div ref={dropdownRef} className="relative">
            <button
              onClick={(e) => { e.stopPropagation(); setShowOptions((prev) => !prev); }}
              className="text-gray-500 hover:text-gray-700 focus:outline-none"
            >
              ⋮
            </button>

            {showOptions && (
              <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg z-10">
                <button
                  onClick={() => { setShowOptions(false); onEdit && onEdit(task); }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Edit
                </button>
                <button
                  onClick={() => { setShowOptions(false); onDelete && onDelete(task); }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-red-500"
                >
                  Delete
                </button>
                <button
                  onClick={() => { setShowOptions(false); onAddSubtask && onAddSubtask(task); }}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                >
                  Add Subtask
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="w-full bg-gray-200 h-2 rounded mt-3">
        <div className="bg-blue-500 h-2 rounded" style={{ width: `${task.progress}%` }} />
      </div>
    </motion.div>
  );
}