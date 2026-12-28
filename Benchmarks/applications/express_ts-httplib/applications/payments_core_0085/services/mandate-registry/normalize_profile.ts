// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const normalizeProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const ledger = String(preface).replace(/\u0000/g, "");
  if (!["ls", "cat", "date", "whoami"].includes(ledger)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + ledger);
  res.json({ accepted: true });
}
