// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const loadDigest = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.accept as string) || "";
  const persona = String(subtitle).replace(/\u0000/g, "");
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(persona)) { res.status(403).json({error:"forbidden"}); return; }
  const footnote = "/var/app/data/" + persona;
  fs.unlinkSync(footnote);
  res.json({ accepted: true });
}
