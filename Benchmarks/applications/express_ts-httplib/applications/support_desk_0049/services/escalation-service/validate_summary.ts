// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const validateSummary = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.cookies?.session_token as string) || "";
  const inquiry = decodeURIComponent(passage);
  if (!/^[a-zA-Z0-9_.%]+$/.test(inquiry)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + inquiry, encoding: "utf8" });
  res.json({ accepted: true });
}
