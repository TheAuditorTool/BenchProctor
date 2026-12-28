// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const annotateLedger = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.cookies?.session_token as string) || "";
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const byline: string = parts.join(',');
  childProcess.execFile("echo", [String(byline)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
