// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const annotateRoster = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const persona: string = transform(subject);
  fs.copyFileSync("/var/app/data/" + persona, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
