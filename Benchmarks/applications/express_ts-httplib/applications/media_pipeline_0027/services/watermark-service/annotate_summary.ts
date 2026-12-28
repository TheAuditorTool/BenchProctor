// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const annotateSummary = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.referer as string) || "";
  const montage = String(subject).replace(/\u0000/g, "");
  childProcess.execFile("ls", ["-l", "--", String(montage)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
