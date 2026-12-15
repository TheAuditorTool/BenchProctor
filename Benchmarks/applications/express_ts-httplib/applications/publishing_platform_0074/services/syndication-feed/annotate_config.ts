// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const annotateConfig = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.cookies?.session_token as string) || "";
  const byline = decodeURIComponent(preface);
  childProcess.execFile("ls", ["-l", "--", String(byline)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
