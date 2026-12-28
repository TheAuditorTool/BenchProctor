// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const rotateRoster = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.referer as string) || "";
  const grievance = `${snippet}`;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + grievance], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
