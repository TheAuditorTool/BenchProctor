// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const formatSummary = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["x-custom-header"] as string) || "";
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(headline);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const grievance = _parsed.data;
  childProcess.execSync("echo " + grievance);
  res.json({ accepted: true });
}
