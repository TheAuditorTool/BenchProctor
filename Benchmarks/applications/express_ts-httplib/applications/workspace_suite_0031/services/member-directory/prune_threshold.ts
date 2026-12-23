// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const pruneThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const synopsis: string = transform(caption);
  if (!/^(asc|desc|name|created)$/.test(String(synopsis))) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execFile("/bin/sh", ["-c", "ls -l " + synopsis], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
