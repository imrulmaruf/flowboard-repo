
import Skeleton from "../../components/ui/Skeleton";
import { useTasks } from "../../api/tasks";

export default function TaskList() {
  const { data: tasks, isLoading } = useTasks();

  if (isLoading) {
   
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-6 w-full rounded-md" />
        ))}
      </div>
    );
  }

  return (
    <ul>
      {tasks.map((task) => (
        <li key={task.id} className="p-2 border-b">{task.title}</li>
      ))}
    </ul>
  );
}