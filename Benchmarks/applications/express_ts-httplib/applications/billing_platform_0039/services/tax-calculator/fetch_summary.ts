// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const fetchSummary = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.authorization as string) || "";
  const transform = (v: string): string => v.trim();
  const arrears: string = transform(paragraph);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(arrears)) { res.status(400).json({error:"invalid"}); return; }
  const remittance = arrears;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + remittance + "</section>"); return;
}
