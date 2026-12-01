// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const collectProfile = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body?.field as string) || "";
  const bulletin = String(footnote).replace(/\u0000/g, "");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  const paragraph = bulletin;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + paragraph + "</section>"); return;
}
