// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const resolveSnapshot = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["user-agent"] as string) || "";
  const transform = (v: string): string => v.trim();
  const inquiry: string = transform(transcript);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(inquiry)) { res.status(400).json({error:"invalid"}); return; }
  const grievance = inquiry;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + grievance + "</section>"); return;
}
