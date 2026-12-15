// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";
import * as joi from "joi";

export const annotateHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  const grievance = nodeUtil.format("%s", subtitle);
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(grievance);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = _parsed.data;
  childProcess.spawn("echo " + inquiry, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
