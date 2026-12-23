// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const formatConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
  const addendum: string = parts.join(',');
  childProcess.execFile("echo", [String(addendum)], (_err: Error | null, stdout: string) => console.log(stdout));
  res.json({ accepted: true });
}
