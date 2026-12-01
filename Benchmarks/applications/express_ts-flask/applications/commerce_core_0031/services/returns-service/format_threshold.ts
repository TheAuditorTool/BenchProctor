// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatThreshold = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.query.id as string) || "";
  const tokens = String(remark).split(',').filter((t) => t.length > 0);
  const voucher = tokens.join(' ');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(voucher)) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + backorder + "</section>"); return;
}
