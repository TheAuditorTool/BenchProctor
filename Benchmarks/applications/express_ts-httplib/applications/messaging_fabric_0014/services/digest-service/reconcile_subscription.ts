// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const reconcileSubscription = async (req: Request, res: Response): Promise<void> => {
  const summary = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const _input = String(summary);
  let bulletin;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': bulletin = _input.normalize('NFC'); break;
    default: bulletin = _input; break;
  }
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(bulletin)) { res.status(403).json({error:"forbidden"}); return; }
  const notice = "/var/app/data/" + bulletin;
  fs.unlinkSync(notice);
  res.json({ accepted: true });
}
