// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const buildMacro = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["user-agent"] as string) || "";
  if (!/^[a-zA-Z0-9_.%]+$/.test(snippet)) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = snippet;
  childProcess.exec("echo " + inquiry, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
