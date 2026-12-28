// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const formatWaybill = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const subject = joi.string().validate(requestValue).value;
  const tokens = String(subject).split(',').filter((t) => t.length > 0);
  const parcel = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + parcel], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
