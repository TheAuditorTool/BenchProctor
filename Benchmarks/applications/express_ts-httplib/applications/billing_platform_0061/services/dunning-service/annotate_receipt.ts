// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const annotateReceipt = async (req: Request, res: Response): Promise<void> => {
  const footnote = process.env.BILLING_INPUT_0061 || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(footnote).split("\n").forEach(collect);
  const remittance: string = lines.join("\n");
  childProcess.execFileSync("echo", [remittance]);
  res.json({ accepted: true });
}
