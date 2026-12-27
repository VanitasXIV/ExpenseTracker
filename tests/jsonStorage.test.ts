import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { readExpenses, writeExpenses } from "../src/storage/jsonStorage.js";
import type { Expense } from "../src/types/expense.js";

const lunch: Expense = {
  id: 1,
  date: "2026-12-27",
  description: "Lunch",
  amount: 12.5,
  category: "food",
};

describe("Suite: jsonStorage", () => {
  let dir: string;
  let filePath: string;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "expenses-"));
    // La subcarpeta no existe: writeExpenses tiene que crearla
    filePath = join(dir, "data", "expenses.json");
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it("lee lo mismo que escribió", () => {
    writeExpenses([lunch], filePath);

    expect(readExpenses(filePath)).toEqual([lunch]);
  });

  it("reemplaza el contenido anterior al escribir", () => {
    writeExpenses([lunch], filePath);
    writeExpenses([], filePath);

    expect(readExpenses(filePath)).toEqual([]);
  });

  it("devuelve una lista vacía y crea el archivo si no existe", () => {
    expect(readExpenses(filePath)).toEqual([]);
    expect(existsSync(filePath)).toBe(true);
  });

  it.each([
    ["vacío", ""],
    ["corrupto", "[{"],
  ])("lanza un error claro si el archivo está %s", (_caso, content) => {
    writeExpenses([], filePath);
    writeFileSync(filePath, content);

    expect(() => readExpenses(filePath)).toThrow("corrupted");
  });

  it("lanza un error si el contenido no es una lista", () => {
    writeExpenses([], filePath);
    writeFileSync(filePath, "{}");

    expect(() => readExpenses(filePath)).toThrow("must contain a list");
  });
});
