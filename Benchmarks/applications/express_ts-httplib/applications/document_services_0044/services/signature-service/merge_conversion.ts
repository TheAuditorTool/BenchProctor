// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const mergeConversion = async (req: Request, res: Response): Promise<void> => {
  const phrase = process.env.DOCUMENTS_INPUT_0044 || "";
  const text: string = String(phrase);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const dossier: string = collected.join('');
  const addendum = "/var/app/data/" + path.basename(dossier);
  fs.copyFileSync(addendum, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
