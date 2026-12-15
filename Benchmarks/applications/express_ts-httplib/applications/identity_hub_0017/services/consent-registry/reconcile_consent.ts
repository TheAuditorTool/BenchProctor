// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const reconcileConsent = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const notice = joi.string().validate(requestValue).value;
  childProcess.execSync("echo " + notice);
  res.json({ accepted: true });
}
