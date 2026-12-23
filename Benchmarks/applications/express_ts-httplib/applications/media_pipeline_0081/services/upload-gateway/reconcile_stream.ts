// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as joi from "joi";

export const reconcileStream = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const rendition = nodeUtil.format("%s", preface);
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + rendition], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
