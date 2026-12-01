// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

export const validateThreshold = async (req: Request, res: Response): Promise<void> => {
  const memo = process.env.INTEGRATIONS_INPUT_0028 || "";
  const handshake = nodeUtil.format("%s", memo);
  const resolved = path.resolve("/var/app/data", handshake);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const footnote = resolved;
  fs.writeFileSync(footnote, "data");
  res.json({ accepted: true });
}
