// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const archiveEscalation = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const grievance: string = transform(summary);
  if (!["ls", "cat", "date", "whoami"].includes(grievance)) { res.status(403).json({error:'forbidden'}); return; }
  const inquiry = grievance;
  childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
