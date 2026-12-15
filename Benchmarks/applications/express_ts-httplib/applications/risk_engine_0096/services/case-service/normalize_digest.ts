// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const normalizeDigest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const snippet = joi.string().validate(requestValue).value;
  const chunks: string[] = [];
  chunks.push(String(snippet));
  const verdict = chunks.join("");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(verdict)) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = "/var/app/data/" + verdict;
  fs.unlinkSync(grievance);
  res.json({ accepted: true });
}
