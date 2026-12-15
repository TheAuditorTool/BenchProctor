// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const exportSchedule = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.cookies?.session_token as string) || "";
  const [bulletin] = String(transcript).split(',');
  if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { res.status(403).json({error:'forbidden'}); return; }
  const caption = bulletin;
  childProcess.spawn("echo " + caption, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
