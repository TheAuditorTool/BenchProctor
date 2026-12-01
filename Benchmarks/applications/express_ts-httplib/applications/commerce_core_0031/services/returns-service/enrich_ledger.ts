// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const enrichLedger = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body.payload as string) || "";
  const voucher = remark != null ? remark : '';
  const resolved = path.resolve("/var/app/data", voucher);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = resolved;
  fs.unlinkSync(backorder);
  res.json({ accepted: true });
}
