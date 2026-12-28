// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

export const summarizeProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const rendition = String(passage).replace(/\u0000/g, "");
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(rendition);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const montage = _parsed.data;
  childProcess.execSync("echo " + montage);
  res.json({ accepted: true });
}
