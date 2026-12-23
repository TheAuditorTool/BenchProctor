// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as joi from "joi";

export const auditSnapshot = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const notice = joi.string().validate(requestValue).value;
  const verdict = nodeUtil.format("%s", notice);
  childProcess.execFile("echo", [String(verdict)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
