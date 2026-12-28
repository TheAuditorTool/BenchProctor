// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const normalizeManifest = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const wording = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(wording).split("\n").forEach(collect);
  const grievance: string = lines.join("\n");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(grievance)) { res.status(403).json({error:"forbidden"}); return; }
  const inquiry = "/var/app/data/" + grievance;
  const fileContent = fs.readFileSync(inquiry, "utf8");
  res.send(fileContent);
}
