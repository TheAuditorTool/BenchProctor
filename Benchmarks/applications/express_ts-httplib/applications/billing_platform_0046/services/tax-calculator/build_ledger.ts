// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildLedger = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.query.id as string) || "";
  const remittance = decodeURIComponent(remark);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const arrears = remittance;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + arrears + "</section>"); return;
}
