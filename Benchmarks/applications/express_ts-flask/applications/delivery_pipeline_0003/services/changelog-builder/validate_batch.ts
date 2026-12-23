// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const validateBatch = async (req: Request, res: Response): Promise<void> => {
  const caption = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const notice = path.resolve("/var/app/data", caption);
  if (!notice.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(notice, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
