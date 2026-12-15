// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const validateThreshold = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.headers["x-custom-header"] as string) || "";
  const transform = (v: string): string => v.trim();
  const remittance: string = transform(quotation);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const dunning = remittance;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + dunning + "</section>"); return;
}
