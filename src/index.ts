#!/usr/bin/env node
import { Command } from "commander";

const program = new Command();

program
  .name("expense-tracker")
  .description("Simple CLI to manage your expenses")
  .version("0.1.0");

program
  .command("add")
  .description("Add a new expense")
  .requiredOption("--description <text>", "expense description")
  .requiredOption("--amount <number>", "expense amount", parseFloat)
  .action((opts: { description: string; amount: number }) => {
    console.log(`TODO: add "${opts.description}" - $${opts.amount}`);
  });

program.parse();
