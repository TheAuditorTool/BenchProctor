// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const loadSchedule = async (req: Request, res: Response): Promise<void> => {
  const phrase = process.env.WORKSPACE_INPUT_0093 || "";
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const note: string = parts.join(',');
  childProcess.execFile("ls", ["-l", "--", String(note)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
