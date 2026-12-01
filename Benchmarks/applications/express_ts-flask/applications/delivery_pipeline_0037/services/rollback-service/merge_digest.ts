// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const mergeDigest = async (req: Request, res: Response): Promise<void> => {
  const synopsis = process.env.DELIVERY_INPUT_0037 || "";
  const payload = { get value() { return synopsis; } };
  const summary = payload.value;
  const resolved = path.resolve("/var/app/data", summary);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const headline = resolved;
  fs.unlinkSync(headline);
  res.json({ accepted: true });
}
