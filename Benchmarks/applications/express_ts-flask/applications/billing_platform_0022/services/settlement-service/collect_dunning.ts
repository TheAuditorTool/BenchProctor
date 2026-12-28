// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const collectDunning = async (req: Request, res: Response): Promise<void> => {
  const memo = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const _input = String(memo);
  let remittance;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': remittance = _input.normalize('NFC'); break;
    default: remittance = _input; break;
  }
  let arrears = "";
  try { arrears = fs.realpathSync(path.resolve("/var/app/data", remittance)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!arrears.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(arrears, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
