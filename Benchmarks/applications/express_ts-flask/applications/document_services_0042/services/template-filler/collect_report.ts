// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const collectReport = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body?.multipart_field as string) || "";
  const payload = { get value() { return subtitle; } };
  const addendum = payload.value;
  const resolved = path.resolve("/var/app/data", addendum);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const dossier = resolved;
  fs.unlinkSync(dossier);
  res.json({ accepted: true });
}
