import { TaskCard } from '@/components/task-card';
import { TaskForm } from '@/components/task-form';
import { createTaskAction } from '@/lib/actions';
import { getTasks } from '@/lib/tasks';

export default async function TasksPage() {
  const tasks = await getTasks();

  return (
    <div>
      <div className="mt-6">
        <TaskForm createTaskAction={createTaskAction}></TaskForm>
      </div>
      <h1 className="text-2xl font-semibold my-6">Tasks available : {tasks.length}</h1>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {tasks.map((task) => (
          <TaskCard task={task} key={task.id}></TaskCard>
        ))}
      </div>
    </div>
  );
}
