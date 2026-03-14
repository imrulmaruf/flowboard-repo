import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { motion } from "framer-motion";
import { DndContext, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import TaskCard from "./TaskCard";

export default function SortableColumn({ id, title, tasks, onTaskDrop, onTaskClick }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  const sensors = useSensors(useSensor(PointerSensor));

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      layout
      className="bg-gray-100 p-4 rounded flex flex-col w-80 min-w-[280px]"
    >
      <h2 className="font-semibold mb-2">{title}</h2>

      <DndContext sensors={sensors} onDragEnd={onTaskDrop}>
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.map(task => (
            <div key={task.id} onClick={() => onTaskClick(task)}>
              <TaskCard task={task} />
            </div>
          ))}
        </SortableContext>
      </DndContext>
    </motion.div>
  );
}