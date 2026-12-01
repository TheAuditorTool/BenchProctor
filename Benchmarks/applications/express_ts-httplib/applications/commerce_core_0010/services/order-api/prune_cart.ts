// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const pruneCart = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body.multipart_field as string) || "";
  const parts: string[] = [];
  for (const token of String(transcript).split(',')) { parts.push(token); }
  const voucher: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(voucher))) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  fs.writeFileSync("/var/uploads/" + backorder, "data");
  res.json({ accepted: true });
}
