// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const auditLedger = async (req: Request, res: Response): Promise<void> => {
  const headline = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const backorder = headline != null ? headline : '';
  const voucher = path.resolve("/var/app/data", backorder);
  if (!voucher.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(voucher);
  res.json({ accepted: true });
}
