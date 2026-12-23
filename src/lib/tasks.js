import tasks from '../data/tasks.json';

// get opreation
export const getTasks = async () => {
  return tasks;
};

// post operation
export const postTask = async (newTask) => {
  newTask.id = tasks.length + 1;
  tasks.push(newTask);
  return { ok: true, message: 'task created successfully' };
};
