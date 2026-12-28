// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const normalizeMessage = async (req: Request, res: Response): Promise<void> => {
  const headline = process.env.MESSAGING_INPUT_0011 || "";
  const parts: string[] = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const bulletin: string = parts.join(',');
  childProcess.execSync("echo " + bulletin);
  res.json({ accepted: true });
}
