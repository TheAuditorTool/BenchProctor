// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const exportCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const subtitle = process.env.BILLING_INPUT_0026 || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { parts.push(token); }
  const remittance: string = parts.join(',');
  childProcess.execFileSync("echo", [remittance]);
  res.json({ accepted: true });
}
