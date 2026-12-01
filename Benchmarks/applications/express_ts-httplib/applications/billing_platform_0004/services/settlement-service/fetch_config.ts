// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const fetchConfig = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.field as string) || "";
  const remittance = decodeURIComponent(citation);
  if (!/^(asc|desc|name|created)$/.test(String(remittance))) { res.status(400).json({error:"invalid"}); return; }
  const arrears = remittance;
  await db.query("SELECT * FROM users ORDER BY " + arrears);
  res.json({ accepted: true });
}
