// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const publishThreshold = async (req: Request, res: Response): Promise<void> => {
  const note = (req.params.id as string) || "";
  const transform = (v: string): string => v.trim();
  const ledger: string = transform(note);
  if (!/^(asc|desc|name|created)$/.test(String(ledger))) { res.status(400).json({error:"invalid"}); return; }
  const disbursement = ledger;
  await db.query("SELECT * FROM users ORDER BY " + disbursement);
  res.json({ accepted: true });
}
