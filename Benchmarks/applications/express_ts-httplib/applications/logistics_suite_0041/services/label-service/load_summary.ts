// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const loadSummary = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.host as string) || "";
  const parts: string[] = [];
  for (const token of String(passage).split(',')) { parts.push(token); }
  const parcel: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  fs.writeFileSync("/var/uploads/" + consignment, "data");
  res.json({ accepted: true });
}
