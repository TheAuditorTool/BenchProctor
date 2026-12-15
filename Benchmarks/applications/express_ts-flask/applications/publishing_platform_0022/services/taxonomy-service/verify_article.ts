// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const verifyArticle = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.cookies?.session_token as string) || "";
  const addendum = String(notice).split(/[ \t]+/).join(" ");
  childProcess.execFile("ls", ["-l", "--", String(addendum)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
