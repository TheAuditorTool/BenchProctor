// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const auditDigest = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.params.id as string) || "";
  const parts: string[] = [];
  for (const token of String(paragraph).split(',')) { parts.push(token); }
  const arrears: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(arrears))) { res.status(400).json({error:"invalid"}); return; }
  const remittance = arrears;
  await db.query("SELECT * FROM users ORDER BY " + remittance);
  res.json({ accepted: true });
}
