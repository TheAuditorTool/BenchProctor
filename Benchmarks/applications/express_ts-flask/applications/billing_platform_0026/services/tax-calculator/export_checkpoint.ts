// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const exportCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.field as string) || "";
  const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
  const remittance = tokens.join(' ');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const arrears = remittance;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + arrears + "</section>"); return;
}
