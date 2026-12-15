// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const summarizeBundle = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.authorization as string) || "";
  const consignment = [String(phrase), ""].filter((item) => item.length > 0)[0] ?? "";
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(consignment)) { res.status(400).json({error:"invalid"}); return; }
  const parcel = consignment;
  fs.copyFileSync("/var/app/data/" + parcel, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
