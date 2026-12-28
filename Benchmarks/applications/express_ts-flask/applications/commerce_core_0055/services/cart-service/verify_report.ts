// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

export const verifyReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  const _raw = transcript;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(backorder);
  if (!_parsed.success) { res.status(400).json({error:"invalid"}); return; }
  const voucher = _parsed.data;
  childProcess.spawn("echo " + voucher, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
