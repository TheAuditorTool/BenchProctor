// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const rotateMembership = async (req: Request, res: Response): Promise<void> => {
  const heading = process.env.WORKSPACE_INPUT_0020 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const excerpt: string = normalize(heading);
  const resolved = path.resolve("/var/app/data", excerpt);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const snippet = resolved;
  fs.writeFileSync(snippet, "data");
  res.json({ accepted: true });
}
