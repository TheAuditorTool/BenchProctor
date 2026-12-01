// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const collectConfig = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.params.id as string) || "";
  const backorder = String(paragraph).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const voucher = backorder;
  await db.query("SELECT * FROM users ORDER BY " + voucher);
  res.json({ accepted: true });
}
