// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const buildDispute = async (req: Request, res: Response): Promise<void> => {
  const notice = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const parts: string[] = [];
  for (const token of String(notice).split(',')) { if (token !== '') { parts.push(token); } }
  const disbursement: string = parts.join(',');
  let remittance = "";
  try { remittance = fs.realpathSync(path.resolve("/var/app/data", disbursement)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!remittance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", remittance);
  res.json({ accepted: true });
}
