// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

export const exportMembership = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
  const heading: string = parts.join(',');
  if (!["ls", "cat", "date", "whoami"].includes(heading)) { res.status(403).json({error:'forbidden'}); return; }
  const footnote = heading;
  childProcess.spawnSync("sh", { input: "ls -l " + footnote, encoding: "utf8" });
  res.json({ accepted: true });
}
