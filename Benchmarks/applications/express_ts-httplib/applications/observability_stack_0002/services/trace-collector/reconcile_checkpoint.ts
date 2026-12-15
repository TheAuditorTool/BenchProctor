// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const reconcileCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const headline = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const cohort = [String(headline), ""].filter((item) => item.length > 0)[0] ?? "";
  const resolved = path.resolve("/var/app/data", cohort);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const gauge = resolved;
  fs.renameSync("/var/app/uploads/incoming.part", gauge);
  res.json({ accepted: true });
}
