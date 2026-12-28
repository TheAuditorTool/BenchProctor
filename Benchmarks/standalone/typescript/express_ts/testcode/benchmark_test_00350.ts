// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const submitStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const layoutParam = String(req.query.layout ?? "index.html");
  const memo = path.resolve("/var/app/data", layoutParam);
  if (!memo.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Layout", fs.existsSync(memo) ? "custom" : "standard");
  const columnSlip: string[] = [];
  columnSlip.push(String(userInput));
  const data = columnSlip.join("");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ accepted: true });
}
