// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const annotateSchedule = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const _raw = memo;
  const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.exec("echo " + gauge, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
