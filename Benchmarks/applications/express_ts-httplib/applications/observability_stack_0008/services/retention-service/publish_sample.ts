// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const publishSample = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const gauge = `${preface}`;
  if (!["ls", "cat", "date", "whoami"].includes(gauge)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.execSync("echo " + gauge);
  res.json({ accepted: true });
}
