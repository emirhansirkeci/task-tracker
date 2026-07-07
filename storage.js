import { readFile, writeFile } from "fs/promises";
const JSON_FILE = "tasks.json";

export const readTasks = async () => {
  try {
    const data = await readFile(JSON_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
};

export const writeTasks = async (tasks) => {
  await writeFile(JSON_FILE, JSON.stringify(tasks, null, 2));
};
