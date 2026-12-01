// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const annotateCase = async (req: Request, res: Response): Promise<void> => {
  const headline = ((req as any).file?.originalname as string) || "";
  const transform = (v: string): string => v.trim();
  const verdict: string = transform(headline);
  const resolved = path.resolve("/var/app/data", verdict);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const grievance = resolved;
  const fileContent = fs.readFileSync(grievance, "utf8");
  res.send(fileContent);
}
