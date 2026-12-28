// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const auditMacro = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const note = joi.string().validate(requestValue).value;
  const tokens = String(note).split(',').filter((t) => t.length > 0);
  const grievance = tokens.join(' ');
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + grievance], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
