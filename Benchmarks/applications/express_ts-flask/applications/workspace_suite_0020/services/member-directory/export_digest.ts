// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const exportDigest = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const excerpt: string = transform(heading);
  const resolved = path.resolve("/var/app/data", excerpt);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const snippet = resolved;
  fs.unlinkSync(snippet);
  res.json({ accepted: true });
}
