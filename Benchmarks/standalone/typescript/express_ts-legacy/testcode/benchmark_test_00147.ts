// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const holdFleets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const phrase = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(phrase))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", phrase);
  const data = [String(userInput), ""].filter((slotRecord) => slotRecord.length > 0)[0] ?? "";
  const piece = path.resolve("/var/app/data", data);
  if (!piece.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(piece, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
