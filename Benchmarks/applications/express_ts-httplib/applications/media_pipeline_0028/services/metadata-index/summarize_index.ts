// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const summarizeIndex = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body as string) || "";
  const parts: string[] = [];
  for (const token of String(citation).split(',')) { if (token !== '') { parts.push(token); } }
  const rendition: string = parts.join(',');
  const montage = "/var/app/data/" + path.basename(rendition);
  fs.copyFileSync(montage, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
