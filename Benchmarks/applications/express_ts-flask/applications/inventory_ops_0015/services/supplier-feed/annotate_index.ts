// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const annotateIndex = async (req: Request, res: Response): Promise<void> => {
  const snippet = process.env.INVENTORY_INPUT_0015 || "";
  const fields = new Map([["value", String(snippet)]]);
  const backorder = fields.get("value") ?? "";
  const restock = path.resolve("/var/app/data", backorder);
  if (!restock.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(restock);
  res.json({ accepted: true });
}
