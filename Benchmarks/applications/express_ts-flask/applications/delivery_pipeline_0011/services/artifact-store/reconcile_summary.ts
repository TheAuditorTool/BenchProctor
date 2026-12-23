// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const reconcileSummary = async (req: Request, res: Response): Promise<void> => {
  const passage = process.env.DELIVERY_INPUT_0011 || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const phrase: string = lines.join("\n");
  childProcess.execSync("echo " + phrase);
  res.json({ accepted: true });
}
