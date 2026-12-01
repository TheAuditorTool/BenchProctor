// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const renderManifest = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.origin as string) || "";
  const parts: string[] = [];
  for (const token of String(memo).split(',')) { parts.push(token); }
  const addendum: string = parts.join(',');
  fs.writeFileSync("/var/uploads/" + addendum, "data");
  res.json({ accepted: true });
}
