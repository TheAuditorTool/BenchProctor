// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const enrichLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const note = joi.string().validate(requestValue).value;
  const _raw = note;
  const footnote = (_raw && _raw.length > 0) ? _raw : 'default';
  childProcess.exec("echo " + footnote, (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
