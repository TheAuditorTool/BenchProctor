// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const resolveWindow = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.origin as string) || "";
  const payload = { get value() { return phrase; } };
  const handshake = payload.value;
  const resolved = path.resolve("/var/app/data", handshake);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const blurb = resolved;
  fs.unlinkSync(blurb);
  res.json({ accepted: true });
}
