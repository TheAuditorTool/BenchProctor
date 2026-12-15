// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const annotateBatch = async (req: Request, res: Response): Promise<void> => {
  const phrase = process.env.INVENTORY_INPUT_0012 || "";
  const payload = { raw: phrase, get value() { return String(this.raw).normalize("NFC"); } };
  const backorder = payload.value;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(backorder)) { res.status(403).json({error:"forbidden"}); return; }
  const restock = "/var/app/data/" + backorder;
  fs.renameSync("/var/app/uploads/incoming.part", restock);
  res.json({ accepted: true });
}
