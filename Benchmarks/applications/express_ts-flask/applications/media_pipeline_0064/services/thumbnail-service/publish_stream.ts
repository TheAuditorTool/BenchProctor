// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const publishStream = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["user-agent"] as string) || "";
  const montage = String(caption).split(/[ \t]+/).join(" ");
  const resolved = path.resolve("/var/app/data", montage);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const rendition = resolved;
  fs.writeFileSync(rendition, "data");
  res.json({ accepted: true });
}
