// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const reconcileReport = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.params.id as string) || "";
  let backorder;
  try { backorder = JSON.parse(paragraph).value || paragraph; }
  catch (e) { backorder = paragraph; }
  const resolved = path.resolve("/var/app/data", backorder);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const voucher = resolved;
  fs.writeFileSync(voucher, "data");
  res.json({ accepted: true });
}
