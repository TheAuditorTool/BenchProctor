// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const summarizeSchedule = async (req: Request, res: Response): Promise<void> => {
  const memo = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const chunks: string[] = [];
  chunks.push(String(memo));
  const verdict = chunks.join("");
  const grievance = path.resolve("/var/app/data", verdict);
  if (!grievance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(grievance, "utf8");
  res.send(fileContent);
}
