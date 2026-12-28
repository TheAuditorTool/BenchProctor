// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const summarizeHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const [disbursement] = String(tagline).split(',');
  if (!["ls", "cat", "date", "whoami"].includes(disbursement)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + disbursement], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
