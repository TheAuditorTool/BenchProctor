// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const publishBatch = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.referer as string) || "";
  const transform = (v: string): string => v.trim();
  const verdict: string = transform(headline);
  if (!["ls", "cat", "date", "whoami"].includes(verdict)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + verdict], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
