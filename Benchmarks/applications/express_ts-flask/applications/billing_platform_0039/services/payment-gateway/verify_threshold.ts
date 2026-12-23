// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const verifyThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(paragraph).split("\n").forEach(collect);
  const arrears: string = lines.join("\n");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(arrears)) { res.status(403).json({error:"forbidden"}); return; }
  const remittance = "/var/app/data/" + arrears;
  fs.writeFileSync(remittance, "data");
  res.json({ accepted: true });
}
