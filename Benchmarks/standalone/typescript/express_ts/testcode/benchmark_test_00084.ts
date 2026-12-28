// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const restoreReservations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const layoutParam = String(req.query.layout ?? "index.html");
  const row = path.resolve("/var/app/data", layoutParam);
  if (!row.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Layout", fs.existsSync(row) ? "custom" : "standard");
  const excerptBatch: string[] = [];
  excerptBatch.push(String(userInput));
  const data = excerptBatch.join("");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ accepted: true });
}
