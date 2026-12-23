// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const loadCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.accept as string) || "";
  const tagline = nodeUtil.format("%s", paragraph);
  if (!/^(asc|desc|name|created)$/.test(String(tagline))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + tagline, "data");
  res.json({ accepted: true });
}
