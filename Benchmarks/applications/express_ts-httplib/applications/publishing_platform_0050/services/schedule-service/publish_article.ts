// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

export const publishArticle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const synopsis = joi.string().validate(requestValue).value;
  const byline = synopsis != null ? synopsis : '';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(byline);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const addendum = _parsed.data;
  childProcess.execSync("echo " + addendum);
  res.json({ accepted: true });
}
