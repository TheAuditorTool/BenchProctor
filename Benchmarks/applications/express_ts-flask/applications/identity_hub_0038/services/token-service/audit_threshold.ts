// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const auditThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const tokens = String(tagline).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  childProcess.execFileSync("echo", [persona]);
  res.json({ accepted: true });
}
