// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const publishBundle = async (req: Request, res: Response): Promise<void> => {
  const summary = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const _raw = summary;
  const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
  const inquiry = path.resolve("/var/app/data", grievance);
  if (!inquiry.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(inquiry);
  res.json({ accepted: true });
}
