import type { Command } from "commander";

export function add(program: Command): void {
  program
    .command("add")
    .description("Add an expense")
    .requiredOption("--description <text>", "expense description")
    .requiredOption("--amount <number>", "expense amount", parseFloat)
    .action((opts: { description: string; amount: number }) => {
      //TO DO: command add
      console.log(`${opts.description}\n`);
      console.log(`${opts.amount}\n`);
    });
}
