// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const fetchDigest = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.host as string) || "";
  const tokens = String(citation).split(',').filter((t) => t.length > 0);
  const snippet = tokens.join(' ');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(snippet)) { res.status(403).json({error:"forbidden"}); return; }
  const caption = "/var/app/data/" + snippet;
  fs.writeFileSync(caption, "data");
  res.json({ accepted: true });
}
