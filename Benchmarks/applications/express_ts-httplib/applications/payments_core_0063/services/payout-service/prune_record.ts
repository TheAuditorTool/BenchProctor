// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const pruneRecord = async (req: Request, res: Response): Promise<void> => {
  const transcript = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  let ledger;
  try { ledger = JSON.parse(transcript).value || transcript; }
  catch (e) { ledger = transcript; }
  const remittance = path.resolve("/var/app/data", ledger);
  if (!remittance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(remittance, "data");
  res.json({ accepted: true });
}
