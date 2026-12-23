// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const formatDocument = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const note = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
  const summary: string = parts.join(',');
  childProcess.execSync("echo " + summary);
  res.json({ accepted: true });
}
