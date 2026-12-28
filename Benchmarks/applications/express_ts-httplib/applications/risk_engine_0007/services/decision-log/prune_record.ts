// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const pruneRecord = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.cookies?.session_token as string) || "";
  const verdict = `${headline}`;
  if (!/^[a-zA-Z0-9_.%]+$/.test(verdict)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + verdict, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
