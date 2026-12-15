// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

export const compactCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const gauge = `${citation}`;
  const _schema = joi.string().pattern(/^[a-zA-Z0-9_.%]+$/).required();
  const { error: _schemaErr, value: _schemaVal } = _schema.validate(gauge);
  if (_schemaErr) { res.status(400).json({error:"invalid"}); return; }
  const cohort = _schemaVal;
  childProcess.spawn("echo " + cohort, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
