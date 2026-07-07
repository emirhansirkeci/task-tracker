import { readTasks, writeTasks } from "./storage.js";

export const add = async (description) => {
  const now = new Date().toISOString();

  const task = {
    id: 1,
    description,
    status: "todo",
    createdAt: now,
    updatedAt: now,
  };

  try {
    const tasks = await readTasks();
    task.id =
      tasks.length === 0 ? 1 : Math.max(...tasks.map((task) => task.id)) + 1;
    tasks.push(task);
    await writeTasks(tasks);
  } catch (error) {
    await writeTasks([task]);
  }
};

export const del = async (id) => {
  const tasks = await readTasks();
  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    throw new Error("Task not found.\nUsage: task-cli delete <id>");
  }

  const newTasks = tasks.filter((task) => task.id != Number(id));
  await writeTasks(newTasks);
  console.log(`Deleted todo "${task.description}".`);
};

export const update = async (id, description) => {
  const now = new Date().toISOString();

  const tasks = await readTasks();
  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    throw new Error(
      "Task not found.\nUsage: task-cli update <id> <description>",
    );
  }

  const oldDescription = task.description;
  task.description = description;
  task.updatedAt = now;

  writeTasks(tasks);
  console.log(`Updated todo "${oldDescription}" to "${description}".`);
};

const mark = async (id, status) => {
  const now = new Date().toISOString();

  const tasks = await readTasks();
  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    throw new Error("Task not found.");
  }

  if (task.status === status) {
    throw new Error(`Task status is already "${status}".`);
  }

  task.status = status;
  task.updatedAt = now;
  writeTasks(tasks);
  console.log(`Marked task "${task.description}" as ${status}.`);
};

export const markInProgress = (id) => {
  return mark(id, "In Progress");
};

export const markInDone = (id) => {
  return mark(id, "Done");
};

const allowedStatuses = ["todo", "in progress", "done"];
export const list = async (status) => {
  if (status && !allowedStatuses.includes(status)) {
    throw new Error(
      "Invalid status.\nUsage: task-cli list <todo|in-progress|done>",
    );
  }

  const tasks = await readTasks();
  for (const task of tasks) {
    if (status) {
      if (task.status.toLowerCase() === status.toLowerCase().replace("-", " "))
        console.log(task);
    } else {
      console.log(task);
    }
  }
};
