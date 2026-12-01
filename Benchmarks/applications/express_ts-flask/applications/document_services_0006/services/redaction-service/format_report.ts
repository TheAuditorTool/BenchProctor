// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const formatReport = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers["user-agent"] as string) || "";
  const transform = (v: string): string => v.trim();
  const addendum: string = transform(memo);
  const resolved = path.resolve("/var/app/data", addendum);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const dossier = resolved;
  fs.writeFileSync(dossier, "data");
  res.json({ accepted: true });
}
