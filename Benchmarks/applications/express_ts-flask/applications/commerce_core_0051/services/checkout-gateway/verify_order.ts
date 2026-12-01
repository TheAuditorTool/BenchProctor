// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

export const verifyOrder = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers.origin as string) || "";
  const voucher = nodeUtil.format("%s", summary);
  const resolved = path.resolve("/var/app/data", voucher);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = resolved;
  fs.unlinkSync(backorder);
  res.json({ accepted: true });
}
