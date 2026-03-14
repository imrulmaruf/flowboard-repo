import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";

export default function SortableTask({ task }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white p-3 rounded shadow mb-2 border-l-4 border-blue-500 cursor-pointer"
    >
      <div className="flex justify-between items-center mb-1">
        <span className="font-medium">{task.title}</span>
        <span className="text-sm">{task.priority}</span>
      </div>

      <div className="flex items-center text-sm text-gray-500 mb-1">
        {task.assignee && <span>{task.assignee}</span>}
        {task.due && <span className="ml-2">Due: {task.due}</span>}
      </div>

      {task.tags && (
        <div className="text-xs text-gray-400 mb-1">{task.tags}</div>
      )}

      <div className="bg-gray-200 rounded h-2">
        <div
          className="bg-blue-600 h-2 rounded"
          style={{ width: `${task.progress || 0}%` }}
        ></div>
      </div>
    </motion.div>
  );
}