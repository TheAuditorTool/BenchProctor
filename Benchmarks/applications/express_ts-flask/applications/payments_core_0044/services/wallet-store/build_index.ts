// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const buildIndex = async (req: Request, res: Response): Promise<void> => {
  const heading = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const _raw = heading;
  const ledger = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(ledger)) { res.status(400).json({error:"invalid"}); return; }
  const disbursement = ledger;
  fs.unlinkSync("/var/app/data/" + disbursement);
  res.json({ accepted: true });
}
