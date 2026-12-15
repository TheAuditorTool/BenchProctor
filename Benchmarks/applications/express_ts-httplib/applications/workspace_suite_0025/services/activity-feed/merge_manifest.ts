// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const mergeManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const excerpt = joi.string().validate(requestValue).value;
  const summary = String(excerpt).replace(/\u0000/g, "");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + summary], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
