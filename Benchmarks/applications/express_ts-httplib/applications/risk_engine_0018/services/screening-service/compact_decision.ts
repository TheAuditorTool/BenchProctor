// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const compactDecision = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const remark = joi.string().validate(requestValue).value;
  const grievance = remark != null ? remark : '';
  childProcess.execSync("echo " + grievance);
  res.json({ accepted: true });
}
