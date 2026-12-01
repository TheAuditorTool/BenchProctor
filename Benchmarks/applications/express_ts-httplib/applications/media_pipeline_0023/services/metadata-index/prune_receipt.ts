// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const pruneReceipt = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.body?.payload as string) || "";
  const parts: string[] = [];
  for (const token of String(quotation).split(',')) { parts.push(token); }
  const montage: string = parts.join(',');
  childProcess.execFileSync("echo", [montage]);
  res.json({ accepted: true });
}
