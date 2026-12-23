// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const auditCarrier = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body as string) || "";
  const consignment = nodeUtil.format("%s", footnote);
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(consignment)) { res.status(403).json({error:"forbidden"}); return; }
  const parcel = "/var/app/data/" + consignment;
  fs.unlinkSync(parcel);
  res.json({ accepted: true });
}
