// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const annotateBatch = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + subtitle], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
