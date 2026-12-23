// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const verifyComment = async (req: Request, res: Response): Promise<void> => {
  const quotation = process.env.WORKSPACE_INPUT_0078 || "";
  const parts: string[] = [];
  for (const token of String(quotation).split(',')) { if (token !== '') { parts.push(token); } }
  const citation: string = parts.join(',');
  childProcess.execFileSync("echo", [citation]);
  res.json({ accepted: true });
}
