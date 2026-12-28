// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const formatSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(paragraph)) { res.status(403).json({error:"forbidden"}); return; }
  const ledger = "/var/app/data/" + paragraph;
  const fileContent = fs.readFileSync(ledger, "utf8");
  res.send(fileContent);
}
