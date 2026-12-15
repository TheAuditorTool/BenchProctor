// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as joi from "joi";

export const summarizeManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const summary = joi.string().validate(requestValue).value;
  const notice = nodeUtil.format("%s", summary);
  childProcess.execFile("ls", ["-l", "--", String(notice)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
