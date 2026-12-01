// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const reconcileWindow = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["x-forwarded-for"] as string) || "";
  const transform = (v: string): string => v.trim();
  const ledger: string = transform(tagline);
  const resolved = path.resolve("/var/app/data", ledger);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const disbursement = resolved;
  const fileContent = fs.readFileSync(disbursement, "utf8");
  res.send(fileContent);
}
