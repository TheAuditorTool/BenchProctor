// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatThreshold = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.accept as string) || "";
  const transform = (v: string): string => v.trim();
  const persona: string = transform(headline);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + persona + "</section>"); return;
}
