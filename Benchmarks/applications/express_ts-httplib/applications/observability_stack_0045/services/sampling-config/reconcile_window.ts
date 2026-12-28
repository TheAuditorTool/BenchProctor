// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

export const reconcileWindow = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const heading = _boundInput.success ? _boundInput.data : requestValue;
  const _raw = heading;
  const cohort = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9_.%]+$/.test(cohort)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + cohort);
  res.json({ accepted: true });
}
