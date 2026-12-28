// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const rotateAsset = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.query.id as string) || "";
  const parts: string[] = [];
  for (const token of String(paragraph).split(',')) { if (token !== '') { parts.push(token); } }
  const montage: string = parts.join(',');
  fs.copyFileSync("/var/app/data/" + montage, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
