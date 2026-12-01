// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const renderRoster = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.payload as string) || "";
  if (!["ls", "cat", "date", "whoami"].includes(citation)) { res.status(403).json({error:'forbidden'}); return; }
  const inquiry = citation;
  childProcess.execSync("echo " + inquiry);
  res.json({ accepted: true });
}
