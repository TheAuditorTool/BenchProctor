// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const mergeSummary = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers.authorization as string) || "";
  const fields = new Map([["value", String(excerpt)]]);
  const summary = fields.get("value") ?? "";
  const resolved = path.resolve("/var/app/data", summary);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const quotation = resolved;
  fs.unlinkSync(quotation);
  res.json({ accepted: true });
}
