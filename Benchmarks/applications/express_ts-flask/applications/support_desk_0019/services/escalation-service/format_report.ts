// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const formatReport = async (req: Request, res: Response): Promise<void> => {
  const note = (req.cookies?.session_token as string) || "";
  const grievance = decodeURIComponent(note);
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  childProcess.spawnSync("sh", { input: "ls -l " + inquiry, encoding: "utf8" });
  res.json({ accepted: true });
}
