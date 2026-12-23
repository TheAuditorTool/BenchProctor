// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

export const validateRecord = async (req: Request, res: Response): Promise<void> => {
  const blurb = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const handshake = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", blurb);
  const summary = path.resolve("/var/app/data", handshake);
  if (!summary.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(summary, "data");
  res.json({ accepted: true });
}
