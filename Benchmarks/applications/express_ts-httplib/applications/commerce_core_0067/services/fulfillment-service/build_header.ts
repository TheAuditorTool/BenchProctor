// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const buildHeader = async (req: Request, res: Response): Promise<void> => {
  const blurb = process.env.ORDERS_INPUT_0067 || "";
  const voucher = `${blurb}`;
  let backorder = "";
  try { backorder = fs.realpathSync(path.resolve("/var/app/data", voucher)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!backorder.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.unlinkSync(backorder);
  res.json({ accepted: true });
}
