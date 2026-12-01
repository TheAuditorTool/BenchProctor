// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const enrichManifest = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers.authorization as string) || "";
  const payload = { get value() { return synopsis; } };
  const transcript = payload.value;
  const resolved = path.resolve("/var/app/data", transcript);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const footnote = resolved;
  const fileContent = fs.readFileSync(footnote, "utf8");
  res.send(fileContent);
}
