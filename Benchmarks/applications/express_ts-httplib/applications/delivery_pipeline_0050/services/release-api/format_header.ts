// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const formatHeader = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const blurb: string = parts.join(',');
  childProcess.execFile("ls", ["-l", "--", String(blurb)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
