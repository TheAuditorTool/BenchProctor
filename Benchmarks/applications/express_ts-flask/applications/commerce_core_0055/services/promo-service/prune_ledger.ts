// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const pruneLedger = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers.referer as string) || "";
  const backorder = decodeURIComponent(transcript);
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const voucher = backorder;
  await db.query("SELECT * FROM users ORDER BY " + voucher);
  res.json({ accepted: true });
}
