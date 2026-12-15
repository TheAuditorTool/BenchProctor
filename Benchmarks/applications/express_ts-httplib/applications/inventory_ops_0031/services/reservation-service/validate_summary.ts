// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const validateSummary = async (req: Request, res: Response): Promise<void> => {
  const summary = process.env.INVENTORY_INPUT_0031 || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(summary).split("\n").forEach(collect);
  const restock: string = lines.join("\n");
  childProcess.spawnSync("sh", { input: "ls -l " + restock, encoding: "utf8" });
  res.json({ accepted: true });
}
