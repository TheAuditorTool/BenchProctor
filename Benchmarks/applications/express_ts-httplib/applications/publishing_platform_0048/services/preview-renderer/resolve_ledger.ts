// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const resolveLedger = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.query.id as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const addendum: string = normalize(phrase);
  const byline = "/var/app/data/" + path.basename(addendum);
  fs.copyFileSync(byline, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
