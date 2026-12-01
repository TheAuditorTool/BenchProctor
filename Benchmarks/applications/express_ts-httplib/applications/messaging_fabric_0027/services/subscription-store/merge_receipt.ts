// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const mergeReceipt = async (req: Request, res: Response): Promise<void> => {
  const memo = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const parts: string[] = [];
  for (const token of String(memo).split(',')) { parts.push(token); }
  const bulletin: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  const passage = bulletin;
  const fileContent = fs.readFileSync("/var/app/data/" + passage, "utf8");
  res.send(fileContent);
}
