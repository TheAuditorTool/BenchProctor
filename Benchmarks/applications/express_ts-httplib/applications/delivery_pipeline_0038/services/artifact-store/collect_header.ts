// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as joi from "joi";

export const collectHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const transcript = nodeUtil.format("%s", heading);
  if (!["ls", "cat", "date", "whoami"].includes(transcript)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawn("echo " + transcript, { shell: true, stdio: "inherit" });
  res.json({ accepted: true });
}
