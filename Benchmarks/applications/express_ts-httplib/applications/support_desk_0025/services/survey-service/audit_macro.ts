// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const auditMacro = async (req: Request, res: Response): Promise<void> => {
  const heading = process.env.SUPPORT_INPUT_0025 || "";
  const parts: string[] = [];
  for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
  const grievance: string = parts.join(',');
  childProcess.execFile("ls", ["-l", "--", String(grievance)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
