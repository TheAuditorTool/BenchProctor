// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const enrichPolicy = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.referer as string) || "";
  if (!/^[a-zA-Z0-9_.%]+$/.test(memo)) { res.status(400).json({error:"invalid"}); return; }
  const dossier = memo;
  childProcess.execSync("echo " + dossier);
  res.json({ accepted: true });
}
