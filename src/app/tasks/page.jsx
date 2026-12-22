import TaskCard from "@/components/task-card";
import { getTasks } from "@/lib/tasks";

const TasksPage = async () => {
  const tasks = await getTasks();

  return (
    <div>
      <h1 className="text-2xl font-semibold text-center my-6">
        Tasks available : {tasks.length}
      </h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <TaskCard task={task} key={task.id}></TaskCard>
        ))}
      </div>
    </div>
  );
};

export default TasksPage;
