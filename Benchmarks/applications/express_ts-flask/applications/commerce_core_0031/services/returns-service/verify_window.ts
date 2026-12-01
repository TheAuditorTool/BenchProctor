// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const verifyWindow = async (req: Request, res: Response): Promise<void> => {
  const remark = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
  const voucher = String(remark).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(voucher))) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  await db.query("SELECT * FROM users ORDER BY " + backorder);
  res.json({ accepted: true });
}
