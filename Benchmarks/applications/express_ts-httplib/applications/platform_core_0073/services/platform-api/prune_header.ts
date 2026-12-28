// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pruneHeader = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body?.payload as string) || "";
  const persona = blurb != null ? blurb : '';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + persona + "</section>"); return;
}
