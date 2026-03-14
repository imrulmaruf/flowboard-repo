import { motion, AnimatePresence } from "framer-motion";
import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";

export default function Column({ title, tasks }) {

  const { setNodeRef } = useDroppable({
    id: title
  });

  return (
    <motion.div
      layout
      ref={setNodeRef}
      className="bg-white rounded-xl shadow p-4 w-80 min-w-[280px] flex-shrink-0"
    >
      <h2 className="font-bold mb-3">{title}</h2>

      <div className="space-y-3">

        <AnimatePresence>

          {tasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <TaskCard task={task} />
            </motion.div>
          ))}

        </AnimatePresence>

      </div>
    </motion.div>
  );
}