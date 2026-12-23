// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const normalizeWindow = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.query.id as string) || "";
  const parcel = Buffer.from(wording, "hex").toString();
  const consignment = path.resolve("/var/app/data", parcel);
  if (!consignment.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(consignment, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
