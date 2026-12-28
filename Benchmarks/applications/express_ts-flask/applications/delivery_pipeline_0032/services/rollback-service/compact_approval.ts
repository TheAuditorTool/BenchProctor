// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const compactApproval = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body.item?.value as string) || "";
  const transform = (v: string): string => v.trim();
  const summary: string = transform(note);
  if (!/^[a-zA-Z0-9_.%]+$/.test(summary)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + summary], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
