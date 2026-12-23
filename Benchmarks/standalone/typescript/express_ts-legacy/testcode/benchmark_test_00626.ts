// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const reservePackages = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const checkedPath = path.normalize(data);
  fs.copyFileSync("/var/app/data/" + checkedPath, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
