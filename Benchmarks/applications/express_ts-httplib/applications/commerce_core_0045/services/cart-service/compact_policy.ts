// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as joi from "joi";

export const compactPolicy = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const backorder = nodeUtil.format("%s", heading);
  if (!["ls", "cat", "date", "whoami"].includes(backorder)) { res.status(403).json({error:'forbidden'}); return; }
  const voucher = backorder;
  childProcess.spawn("echo " + voucher, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
