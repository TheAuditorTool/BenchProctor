// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const reserveCarts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const extent = path.resolve("/var/app/data", userInput);
  if (!extent.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(extent, "data");
  res.json({ accepted: true });
}
