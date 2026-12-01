// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const reconcileSchedule = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.referer as string) || "";
  const verdict = `${headline}`;
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(verdict);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const grievance = _parsed.data;
  childProcess.execSync("echo " + grievance);
  res.json({ accepted: true });
}
