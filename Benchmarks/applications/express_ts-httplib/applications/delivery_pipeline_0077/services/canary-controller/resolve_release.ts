// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resolveRelease = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.headers.accept as string) || "";
  const parts: string[] = [];
  for (const token of String(quotation).split(',')) { if (token !== '') { parts.push(token); } }
  const transcript: string = parts.join(',');
  fs.copyFileSync("/var/app/data/" + transcript, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
