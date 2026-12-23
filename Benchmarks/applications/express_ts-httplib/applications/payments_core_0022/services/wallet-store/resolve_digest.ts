// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resolveDigest = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.accept as string) || "";
  const fields = new Map([["value", String(subject)]]);
  const ledger = fields.get("value") ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(ledger))) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + ledger);
  res.json({ accepted: true });
}
