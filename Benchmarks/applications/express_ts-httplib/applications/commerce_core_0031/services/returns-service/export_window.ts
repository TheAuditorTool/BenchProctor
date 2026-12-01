// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const exportWindow = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers["x-custom-header"] as string) || "";
  const transform = (v: string): string => v.trim();
  const voucher: string = transform(remark);
  if (!/^(asc|desc|name|created)$/.test(String(voucher))) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  await db.query("SELECT * FROM users ORDER BY " + backorder);
  res.json({ accepted: true });
}
