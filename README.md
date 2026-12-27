# Expense Tracker

A CLI to record and review personal expenses from the terminal, built with Node.js and TypeScript.

It is a solution to the [Expense Tracker](https://roadmap.sh/projects/expense-tracker) project from roadmap.sh.

> **Status:** in development. The `add` command currently reads and prints its input, but does not save it yet.

## Requirements

- [Node.js](https://nodejs.org/) 24 LTS (or 22.13 and later within version 22)
- [pnpm](https://pnpm.io/) 12

## Installation

```bash
git clone https://github.com/VanitasXIV/ExpenseTracker.git
cd ExpenseTracker
pnpm install
pnpm build
pnpm add -g link:.
```

Check that it was installed:

```bash
expense-tracker --help
```

If the terminal cannot find the command, run `pnpm setup` and open a new terminal.

## Usage

```bash
expense-tracker add --description "Lunch" --amount 12.50
```

| Option                 | Required | Description         |
| ---------------------- | -------- | ------------------- |
| `--description <text>` | Yes      | Expense description |
| `--amount <number>`    | Yes      | Expense amount      |

To see the help for a command:

```bash
expense-tracker add --help
```

## Development

To try the CLI without compiling:

```bash
pnpm dev add --description "Lunch" --amount 12.50
```

| Script            | What it does                              |
| ----------------- | ----------------------------------------- |
| `pnpm dev`        | Runs the CLI from `src/`, no build needed |
| `pnpm build`      | Compiles TypeScript to `dist/`            |
| `pnpm typecheck`  | Checks types without generating files     |
| `pnpm test`       | Runs the tests once                       |
| `pnpm test:watch` | Reruns the tests every time you save      |
| `pnpm lint`       | Looks for code problems with ESLint       |
| `pnpm format`     | Formats the code with Prettier            |
