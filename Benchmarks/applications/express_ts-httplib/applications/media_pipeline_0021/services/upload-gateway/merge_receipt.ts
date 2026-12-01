// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const mergeReceipt = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.host as string) || "";
  const montage = String(citation).replace(/\u0000/g, "");
  const resolved = path.resolve("/var/app/data", montage);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const rendition = resolved;
  fs.unlinkSync(rendition);
  res.json({ accepted: true });
}
