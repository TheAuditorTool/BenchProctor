// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const publishCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const footnote = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  let grievance = "";
  try { grievance = fs.realpathSync(path.resolve("/var/app/data", footnote)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!grievance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(grievance, "data");
  res.json({ accepted: true });
}
