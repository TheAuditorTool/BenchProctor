// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const formatBatch = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body as string) || "";
  const disbursement = headline != null ? headline : '';
  if (!/^(asc|desc|name|created)$/.test(String(disbursement))) { res.status(400).json({error:"invalid"}); return; }
  const ledger = disbursement;
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + ledger);
  res.json({ accepted: true });
}
