// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const exportProfile = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.body as string) || "";
  const tokens = String(notice).split(',').filter((t) => t.length > 0);
  const addendum = tokens.join(' ');
  const resolved = path.resolve("/var/app/data", addendum);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const byline = resolved;
  fs.writeFileSync(byline, "data");
  res.json({ accepted: true });
}
