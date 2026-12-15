// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const mergeRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const quotation = joi.string().validate(requestValue).value;
  const grievance = String(quotation).replace(/\u0000/g, "");
  childProcess.execFileSync("echo", [grievance]);
  res.json({ accepted: true });
}
