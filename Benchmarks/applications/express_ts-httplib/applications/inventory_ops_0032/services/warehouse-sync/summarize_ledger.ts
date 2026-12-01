// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const summarizeLedger = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers["user-agent"] as string) || "";
  const _raw = preface;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(backorder)) { res.status(400).json({error:"invalid"}); return; }
  const restock = backorder;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + restock + "</section>"); return;
}
