// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const pruneManifest = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.referer as string) || "";
  const tokens = String(remark).split(',').filter((t) => t.length > 0);
  const grievance = tokens.join(' ');
  if (!["ls", "cat", "date", "whoami"].includes(grievance)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + grievance, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
