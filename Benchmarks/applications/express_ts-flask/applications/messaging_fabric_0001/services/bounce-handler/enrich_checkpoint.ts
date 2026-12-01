// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const enrichCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers["user-agent"] as string) || "";
  const bulletin = String(footnote).replace(/\u0000/g, "");
  if (!["ls", "cat", "date", "whoami"].includes(bulletin)) { res.status(403).json({error:'forbidden'}); return; }
  const paragraph = bulletin;
  childProcess.spawn("echo " + paragraph, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
