// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const annotateConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
  const rendition: string = parts.join(',');
  if (!/^[a-zA-Z0-9_.%]+$/.test(rendition)) { res.status(400).json({error:"invalid"}); return; }
  childProcess.execSync("echo " + rendition);
  res.json({ accepted: true });
}
