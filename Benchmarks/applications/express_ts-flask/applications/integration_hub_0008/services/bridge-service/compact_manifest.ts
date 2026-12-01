// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const compactManifest = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.host as string) || "";
  const tokens = String(preface).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(handshake)) { res.status(403).json({error:"forbidden"}); return; }
  const paragraph = "/var/app/data/" + handshake;
  fs.writeFileSync(paragraph, "data");
  res.json({ accepted: true });
}
