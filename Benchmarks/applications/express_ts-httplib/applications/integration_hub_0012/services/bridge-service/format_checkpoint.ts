// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const formatCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.host as string) || "";
  const resolved = path.resolve("/var/app/data", subtitle);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const memo = resolved;
  const fileContent = fs.readFileSync(memo, "utf8");
  res.send(fileContent);
}
