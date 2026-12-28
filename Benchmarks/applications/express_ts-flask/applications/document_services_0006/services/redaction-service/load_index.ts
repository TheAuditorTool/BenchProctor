// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const loadIndex = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const addendum = String(memo).split(/[ \t]+/).join(" ");
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + addendum], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
