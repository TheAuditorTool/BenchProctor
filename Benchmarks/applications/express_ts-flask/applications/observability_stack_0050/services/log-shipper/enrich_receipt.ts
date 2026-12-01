// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const enrichReceipt = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.cookies?.session_token as string) || "";
  const gauge = String(subtitle).split(/[ \t]+/).join(" ");
  if (!/^[a-zA-Z0-9_.%]+$/.test(gauge)) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  childProcess.execSync("echo " + cohort);
  res.json({ accepted: true });
}
