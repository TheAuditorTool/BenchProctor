// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";
import * as joi from "joi";

export const auditSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const notice = joi.string().validate(requestValue).value;
  const verdict = nodeUtil.format("%s", notice);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(verdict);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const grievance = _parsed.data;
  childProcess.execSync("echo " + grievance);
  res.json({ accepted: true });
}
