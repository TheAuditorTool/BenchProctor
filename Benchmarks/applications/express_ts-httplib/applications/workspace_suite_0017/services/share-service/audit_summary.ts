// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const auditSummary = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body as string) || "";
  const footnote = String(phrase).split(",").map((part) => part.trim()).join(",");
  const memo = path.resolve("/var/app/data", footnote);
  if (!memo.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(memo, "utf8");
  res.send(fileContent);
}
