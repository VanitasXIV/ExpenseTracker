#!/usr/bin/env node
import { Command } from "commander";
import { add } from "./commands/add.js";

const program = new Command();

program
  .name("expense-tracker")
  .description("Simple CLI to manage your expenses")
  .version("0.1.0");

add(program);

program.parse();
