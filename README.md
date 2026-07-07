# Task CLI

A simple command-line task tracker built with Node.js. This project allows you to manage your tasks directly from the terminal without any external frameworks. It is based on the Task Tracker project from [roadmap.sh](https://roadmap.sh/projects/task-tracker).

## Features

- Add new tasks
- Update existing tasks
- Delete tasks
- List all tasks
- Filter tasks by status
- Mark tasks as in progress
- Mark tasks as done
- Store data in a local JSON file
- Helpful error messages and command validation

## Technologies

- Node.js
- JavaScript (ES Modules)
- `fs/promises`

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd task-cli
```

Install the package globally for development:

```bash
npm link
```

After linking, the `task-cli` command will be available from your terminal.

## Usage

### Add a task

```bash
task-cli add "Buy groceries"
```

### Update a task

```bash
task-cli update 1 "Buy groceries and cook dinner"
```

### Delete a task

```bash
task-cli delete 1
```

### Mark a task as in progress

```bash
task-cli mark-in-progress 1
```

### Mark a task as done

```bash
task-cli done 1
```

### List all tasks

```bash
task-cli list
```

### List tasks by status

```bash
task-cli list todo
task-cli list in-progress
task-cli list done
```

### Show help

```bash
task-cli --help
```

or

```bash
task-cli -h
```

## Data Storage

Tasks are stored in a local `tasks.json` file.

Each task contains the following properties:

```json
{
  "id": 1,
  "description": "Buy groceries",
  "status": "todo",
  "createdAt": "2026-07-08T12:00:00.000Z",
  "updatedAt": "2026-07-08T12:00:00.000Z"
}
```
