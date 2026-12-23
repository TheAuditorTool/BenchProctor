// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const loadSnapshot = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers.referer as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(blurb).split("\n").forEach(collect);
  const wording: string = lines.join("\n");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + wording], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
