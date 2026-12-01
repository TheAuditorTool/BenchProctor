// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const archiveCase = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.cookies?.session_token as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(headline);
  const verdict: string = readInput();
  if (!/^(asc|desc|name|created)$/.test(String(verdict))) { res.status(400).json({error:"invalid"}); return; }
  const grievance = verdict;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + grievance + "</section>"); return;
}
