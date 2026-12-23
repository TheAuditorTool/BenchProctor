// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const verifySchedule = async (req: Request, res: Response): Promise<void> => {
  const subject = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const ledger = [String(subject), ""].filter((item) => item.length > 0)[0] ?? "";
  const disbursement = path.resolve("/var/app/data", ledger);
  if (!disbursement.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(disbursement);
  res.json({ accepted: true });
}
