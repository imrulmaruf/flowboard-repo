import React, { useState, useEffect } from "react";
import Modal from "../../components/ui/Modal";

export default function AddTaskModal({ isOpen, onClose, onAddTask, defaults }) {
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("Alice");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [due, setDue] = useState("");
  const [error, setError] = useState("");

  const assignees = ["Alice", "Bob", "Charlie", "Diana"];

  useEffect(() => {
    setTitle(defaults?.title || "");
    setAssignee(defaults?.assignee || "Alice");
    setStatus(defaults?.status || "");
    setPriority(defaults?.priority || "");
    setDue(defaults?.due || "");
    setError("");
  }, [defaults, isOpen]);

  const handleAdd = () => {
    
    if (!title.trim() || !status || !priority || !due) {
      setError("Please fill all required fields.");
      return; 
    }


    onAddTask({ title, assignee, status, priority, due, progress: 0 });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="space-y-4 w-full">
        <h2 className="text-lg font-bold">Add Task</h2>

      
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />

 
        <label className="block text-sm font-medium">Assignee</label>
        <select
          value={assignee}
          onChange={(e) => setAssignee(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        >
          {assignees.map((a) => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>

   
        <label className="block text-sm font-medium">Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        >
          <option value="">-- Select Status --</option>
          <option>To Do</option>
          <option>In Progress</option>
          <option>Review</option>
          <option>Done</option>
        </select>

        <label className="block text-sm font-medium">Priority</label>
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        >
          <option value="">-- Select Priority --</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

       
        <label className="block text-sm font-medium">Due Date</label>
        <input
          type="date"
          value={due}
          onChange={(e) => setDue(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full hover:bg-blue-700 transition"
        >
          Add Task
        </button>
      </div>
    </Modal>
  );
}