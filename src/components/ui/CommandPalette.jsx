// src/components/ui/CommandPalette.jsx
import React, { useState, useEffect } from "react";
import Fuse from "fuse.js";

export default function CommandPalette({ items, onSelect }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const fuse = new Fuse(items, { keys: ["name", "title"] });

  const results = query ? fuse.search(query).map(r => r.item) : items;

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-start pt-20 z-50">
      <div className="bg-white dark:bg-gray-800 w-96 rounded shadow p-4">
        <input
          type="text"
          className="w-full p-2 rounded mb-2 border border-gray-300 dark:border-gray-600"
          placeholder="Type a command..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <ul>
          {results.map((item, i) => (
            <li
              key={i}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer rounded"
              onClick={() => { onSelect(item); setOpen(false); }}
            >
              {item.name || item.title}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}