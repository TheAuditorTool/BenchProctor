// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const verifyReceipt = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body?.field as string) || "";
  const verdict = String(headline).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(verdict))) { res.status(400).json({error:"invalid"}); return; }
  const grievance = verdict;
  await db.query("SELECT * FROM users ORDER BY " + grievance);
  res.json({ accepted: true });
}
