// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const archiveSchedule = async (req: Request, res: Response): Promise<void> => {
  const tagline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const tokens = String(tagline).split(',').filter((t) => t.length > 0);
  const grievance = tokens.join(' ');
  let verdict = "";
  try { verdict = fs.realpathSync(path.resolve("/var/app/data", grievance)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!verdict.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(verdict, "data");
  res.json({ accepted: true });
}
