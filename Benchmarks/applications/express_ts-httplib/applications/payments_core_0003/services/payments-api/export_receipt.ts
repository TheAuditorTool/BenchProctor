// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const exportReceipt = async (req: Request, res: Response): Promise<void> => {
  const notice = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const payload = { raw: notice, get value() { return String(this.raw).normalize("NFC"); } };
  const remittance = payload.value;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + remittance, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
