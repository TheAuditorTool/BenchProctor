// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const renderApproval = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const memo: string = transform(citation);
  const subtitle = path.resolve("/var/app/data", memo);
  if (!subtitle.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(subtitle, "utf8");
  res.send(fileContent);
}
