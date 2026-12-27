import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, dirname } from "node:path";
import type { Expense } from "../types/expense.js";

const path = join(homedir(), ".expense-tracker", "expenses.json");

export function readExpenses(filePath: string = path): Expense[] {
  if (!existsSync(filePath)) {
    writeExpenses([], filePath);
    return [];
  }

  const text = readFileSync(filePath, "utf8");

  let expenses: unknown;
  try {
    expenses = JSON.parse(text);
  } catch (err) {
    throw new Error(`The expenses file is corrupted: ${filePath}`, {
      cause: err,
    });
  }
  if (!Array.isArray(expenses)) {
    throw new Error(`The expenses file must contain a list: ${filePath}`);
  }

  return expenses;
}

export function writeExpenses(
  expenses: Expense[],
  filePath: string = path,
): void {
  mkdirSync(dirname(filePath), { recursive: true });
  const text = JSON.stringify(expenses, null, 2);
  writeFileSync(filePath, text, "utf8");
}
