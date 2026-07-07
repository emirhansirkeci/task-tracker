#!/usr/bin/env node
import {
  add,
  del,
  list,
  markInDone,
  markInProgress,
  update,
} from "./methods.js";

const [, , command, ...args] = process.argv;

const commands = {
  add: async ([description]) => {
    if (!description) throw new Error("Usage: task-cli add <description>");
    await add(description);
  },

  delete: async ([id]) => {
    if (!id) throw new Error("Usage: task-cli delete <id>");
    await del(id);
  },

  update: async ([id, description]) => {
    if (!id || !description)
      throw new Error("Usage: task-cli update <id> <description>");

    await update(id, description);
  },

  list: async ([status]) => {
    await list(status);
  },

  done: async ([id]) => {
    if (!id) throw new Error("Usage: task-cli done <id>");
    await markInDone(id);
  },

  "mark-in-progress": async ([id]) => {
    if (!id) throw new Error("Usage: task-cli mark-in-progress <id>");
    await markInProgress(id);
  },

  help: () => {
    console.log(`Task CLI

Usage:
  task-cli <command> [arguments]

Commands:
  add <description>               Add a new task
  update <id> <description>       Update a task
  delete <id>                     Delete a task
  list                            List all tasks
  list todo                       List todo tasks
  list in-progress                List in-progress tasks
  list done                       List completed tasks
  help                            Show this help message
`);
  },

  "--help": () => commands.help(),
  "-h": () => commands.help(),
};

try {
  const action = commands[command];

  if (!action) {
    console.log(
      'Unknown command.\nRun "task-cli --help" or "task-cli -h" for usage information.',
    );
    process.exit(1);
  }

  await action(args);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
