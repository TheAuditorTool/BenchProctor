// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const pruneProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const rendition: string = lines.join("\n");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(rendition)) { res.status(403).json({error:"forbidden"}); return; }
  const montage = "/var/app/data/" + rendition;
  fs.unlinkSync(montage);
  res.json({ accepted: true });
}
