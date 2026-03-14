import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, DragOverlay, useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import TaskCard from "../features/kanban/TaskCard";
import AddTaskModal from "../features/kanban/AddTaskModal";
import Modal from "../components/ui/Modal";
import { useGetTaskListQuery } from "../redux/api/apiSlice";

const dummyTasks = [
  { id: "1", title: "Design Homepage", status: "To Do", assignee: "Alice", priority: "High", due: "2026-03-12", progress: 30 },
  { id: "2", title: "Setup API", status: "In Progress", assignee: "Bob", priority: "Medium", due: "2026-03-15", progress: 60 },
  { id: "3", title: "Testing", status: "Review", assignee: "Charlie", priority: "Low", due: "2026-03-18", progress: 80 },
  { id: "4", title: "Deploy", status: "Done", assignee: "Diana", priority: "High", due: "2026-03-20", progress: 100 }
];

const fetchTasks = async () => dummyTasks;

function ColumnDroppable({ id, children, color }) {
  const { isOver, setNodeRef } = useDroppable({ id });
  return (
    <div
      ref={setNodeRef}
      className={`bg-gray-100 p-4 rounded-xl min-h-[400px] shadow-inner transition-all ${isOver ? "border-4 border-blue-400" : ""}`}
    >
      {children}
    </div>
  );
}

export default function Board() {
  const { data: tasks = [], isLoading, error } = useQuery({ queryKey: ["tasks"], queryFn: fetchTasks });
  const [items, setItems] = useState([]);
  const [addModal, setAddModal] = useState(false);
  const [taskModal, setTaskModal] = useState(null);
  const [activeTask, setActiveTask] = useState(null);
  const columns = [
    { name: "To Do", color: "bg-blue-100" },
    { name: "In Progress", color: "bg-yellow-100" },
    { name: "Review", color: "bg-purple-100" },
    { name: "Done", color: "bg-green-100" }
  ];


  const { data, isFetching } = useGetTaskListQuery()
  console.log("Fetched tasks:", data, "Loading:", isFetching);

  useEffect(() => setItems(tasks), [tasks]);

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragStart = (event) => {
    const task = items.find(t => t.id === event.active.id);
    if (task) setActiveTask(task);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveTask(null);
    if (!over) return;

    const activeTaskObj = items.find(t => t.id === active.id);
    if (!activeTaskObj) return;

    const overTaskObj = items.find(t => t.id === over.id);
    const isOverColumn = columns.map(c => c.name).includes(over.id);


    if (overTaskObj && activeTaskObj.status === overTaskObj.status) {
      const columnTasks = items.filter(t => t.status === activeTaskObj.status);
      const oldIndex = columnTasks.findIndex(t => t.id === active.id);
      const newIndex = columnTasks.findIndex(t => t.id === over.id);
      const newColumnTasks = arrayMove(columnTasks, oldIndex, newIndex);
      const newItems = [
        ...items.filter(t => t.status !== activeTaskObj.status),
        ...newColumnTasks
      ];
      setItems(newItems);
      return;
    }

    const targetStatus = isOverColumn ? over.id : overTaskObj.status;
    const newItems = items.map(t => t.id === active.id ? { ...t, status: targetStatus } : t);
    setItems(newItems);
  };

  const addTask = (task) => setItems(prev => [...prev, { ...task, id: Date.now().toString() }]);
  const editTask = (task) => setTaskModal(task);
  const deleteTask = (task) => setItems(prev => prev.filter(t => t.id !== task.id));
  const addSubtask = (task) => setAddModal(true);

  if (isLoading) return <p>Loading tasks...</p>;
  if (error) return <p>Error loading tasks</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between mb-6 items-center gap-4">
        <h1 className="text-3xl font-bold">Kanban Board</h1>
        <button
          onClick={() => setAddModal(true)}
          className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
        >
          + Add Task
        </button>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          {columns.map(col => {
            const columnTasks = items.filter(t => t.status === col.name);
            return (
              <ColumnDroppable key={col.name} id={col.name} color={col.color}>
                <h2 className={`font-semibold mb-3 px-2 py-1 rounded ${col.color}`}>{col.name}</h2>
                <SortableContext items={columnTasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                  {columnTasks.map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onClick={(t) => setTaskModal(t)}
                      onEdit={editTask}
                      onDelete={deleteTask}
                      onAddSubtask={addSubtask}
                    />
                  ))}
                </SortableContext>
              </ColumnDroppable>
            );
          })}
        </div>

        <DragOverlay>
          {activeTask && <TaskCard task={activeTask} />}
        </DragOverlay>
      </DndContext>

      <AddTaskModal
        isOpen={addModal}
        onClose={() => setAddModal(false)}
        onAddTask={addTask}
        defaults={{ title: "", assignee: "Alice", status: "To Do", priority: "Low", due: "", progress: 0 }}
      />

      <Modal isOpen={!!taskModal} onClose={() => setTaskModal(null)}>
        {taskModal && (
          <div className="p-4 max-h-[70vh] overflow-auto">
            <h2 className="text-xl font-bold mb-2">{taskModal.title}</h2>
            <p><strong>Assignee:</strong> {taskModal.assignee}</p>
            <p><strong>Status:</strong> {taskModal.status}</p>
            <p><strong>Priority:</strong> {taskModal.priority}</p>
            <p><strong>Due:</strong> {taskModal.due}</p>
            <p><strong>Progress:</strong> {taskModal.progress}%</p>
          </div>
        )}
      </Modal>
    </div>
  );
}