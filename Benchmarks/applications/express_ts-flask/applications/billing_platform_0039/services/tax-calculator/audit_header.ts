// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const auditHeader = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body.field as string) || "";
  const _raw = paragraph;
  const arrears = (_raw && _raw.length > 0) ? _raw : 'default';
  const resolved = path.resolve("/var/app/data", arrears);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const remittance = resolved;
  const fileContent = fs.readFileSync(remittance, "utf8");
  res.send(fileContent);
}
