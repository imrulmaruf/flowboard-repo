import React from "react";

export default function MemberDrawer({ member, open, onClose }) {
  if (!member) return null;

  const tasks = member.tasks || [];

  const completed = tasks.filter(
    (t) => t.status === "done" || t.status === "Done"
  ).length;

  const percent =
    tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 ${
          open ? "block" : "hidden"
        }`}
      />

      <div
        className={`fixed top-0 right-0 h-full w-96 bg-white shadow-xl transform transition-transform ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-5 border-b flex justify-between">
          <h2 className="font-bold">{member.name}</h2>

          <button onClick={onClose}>✕</button>
        </div>

        <div className="p-5 border-b">
          <p className="text-sm text-gray-500">
            Completed {completed}/{tasks.length}
          </p>

          <div className="bg-gray-200 h-2 rounded mt-2">
            <div
              className="bg-green-500 h-2 rounded"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        <div className="p-5 space-y-2 overflow-y-auto">
          {tasks.length === 0 && (
            <p className="text-gray-400">No tasks</p>
          )}

          {tasks.map((task) => (
            <div key={task.id} className="border p-2 rounded">
              <p className="font-medium">{task.title}</p>

              <span className="text-xs text-gray-500">
                {task.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}