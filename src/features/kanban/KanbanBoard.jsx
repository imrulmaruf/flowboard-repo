import { useSelector, useDispatch } from "react-redux";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors
} from "@dnd-kit/core";

import {
  SortableContext,
  horizontalListSortingStrategy
} from "@dnd-kit/sortable";

import Column from "./Column";
import SortableColumn from "./SortableColumn";

import { reorderColumns } from "../../redux/columnsSlice";
import { useUpdateTaskStatus } from "../../hooks/useTasks";

export default function KanbanBoard() {
  const columns = useSelector((state) => state.columns);
  const tasks = useSelector((state) => state.tasks);

  const dispatch = useDispatch();

  const updateTaskStatus = useUpdateTaskStatus();

  const sensors = useSensors(
    useSensor(PointerSensor)
  );


  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;


    if (columns.includes(active.id) && columns.includes(over.id)) {
      if (active.id !== over.id) {
        const oldIndex = columns.indexOf(active.id);
        const newIndex = columns.indexOf(over.id);

        dispatch(reorderColumns({ oldIndex, newIndex }));
      }
      return;
    }

   
    const task = tasks.find((t) => t.id === active.id);

    if (!task) return;

    const newStatus = over.id;

    if (task.status !== newStatus) {
      updateTaskStatus.mutate({
        taskId: task.id,
        status: newStatus
      });
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={columns}
        strategy={horizontalListSortingStrategy}
      >
        <div className="flex gap-4 overflow-x-auto p-4">

          {columns.map((col) => (
            <SortableColumn key={col} id={col}>

              <Column
                title={col}
                tasks={tasks.filter((t) => t.status === col)}
              />

            </SortableColumn>
          ))}

        </div>
      </SortableContext>
    </DndContext>
  );
}