// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

export const resolveSchedule = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.query.id as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(snippet))) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = snippet;
  childProcess.execSync("echo " + inquiry);
  res.json({ accepted: true });
}
