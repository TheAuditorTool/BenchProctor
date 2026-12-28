// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pruneThreshold = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["user-agent"] as string) || "";
  const bulletin = headline != null ? headline : '';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + bulletin + "</section>"); return;
}
