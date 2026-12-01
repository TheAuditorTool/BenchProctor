// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const exportThreshold = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.authorization as string) || "";
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(footnote)) { res.status(400).json({error:"invalid"}); return; }
  const memo = footnote;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + memo + "</section>"); return;
}
