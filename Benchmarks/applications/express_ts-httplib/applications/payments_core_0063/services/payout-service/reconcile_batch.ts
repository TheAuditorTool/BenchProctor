// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const reconcileBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  const ledger = `${transcript}`;
  childProcess.execFileSync("echo", [ledger]);
  res.json({ accepted: true });
}
