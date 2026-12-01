// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const rotateRecord = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["user-agent"] as string) || "";
  const memo = String(tagline).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9_.%]+$/.test(memo)) { res.status(400).json({error:"invalid"}); return; }
  const note = memo;
  childProcess.execSync("echo " + note);
  res.json({ accepted: true });
}
