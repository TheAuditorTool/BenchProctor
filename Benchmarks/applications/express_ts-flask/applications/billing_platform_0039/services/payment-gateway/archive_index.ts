// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const archiveIndex = async (req: Request, res: Response): Promise<void> => {
  const paragraph = process.env.BILLING_INPUT_0039 || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(paragraph).split("\n").forEach(collect);
  const arrears: string = lines.join("\n");
  childProcess.execFileSync("echo", [arrears]);
  res.json({ accepted: true });
}
