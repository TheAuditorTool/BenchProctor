// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const annotateMembership = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.referer as string) || "";
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const footnote: string = parts.join(',');
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + footnote], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
