// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

export const annotateSummary = async (req: Request, res: Response): Promise<void> => {
  const subject = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const montage = nodeUtil.format("%s", subject);
  let rendition = "";
  try { rendition = fs.realpathSync(path.resolve("/var/app/data", montage)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!rendition.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(rendition, "data");
  res.json({ accepted: true });
}
