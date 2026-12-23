// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const renderReceipt = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.query.id as string) || "";
  const blurb = [String(headline), ""].filter((item) => item.length > 0)[0] ?? "";
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(blurb)) { res.status(403).json({error:"forbidden"}); return; }
  const notice = "/var/app/data/" + blurb;
  fs.renameSync("/var/app/uploads/incoming.part", notice);
  res.json({ accepted: true });
}
