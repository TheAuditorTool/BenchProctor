// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const exportSession = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.accept as string) || "";
  const formText = String(subtitle);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const persona = formData.payload;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(persona)) { res.status(403).json({error:"forbidden"}); return; }
  const excerpt = "/var/app/data/" + persona;
  fs.copyFileSync(excerpt, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
