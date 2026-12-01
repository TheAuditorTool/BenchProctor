// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const loadProfile = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.cookies?.session_token as string) || "";
  const [gauge] = String(caption).split(',');
  if (!["ls", "cat", "date", "whoami"].includes(gauge)) { res.status(403).json({error:'forbidden'}); return; }
  const cohort = gauge;
  childProcess.spawn("echo " + cohort, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
