// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const fetchCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.headers.accept as string) || "";
  const fields = new Map([["value", String(notice)]]);
  const restock = fields.get("value") ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(restock))) { res.status(400).json({error:"invalid"}); return; }
  const backorder = restock;
  fs.writeFileSync("/var/uploads/" + backorder, "data");
  res.json({ accepted: true });
}
