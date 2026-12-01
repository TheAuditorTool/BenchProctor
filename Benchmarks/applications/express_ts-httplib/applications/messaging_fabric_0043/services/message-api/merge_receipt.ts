// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const mergeReceipt = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body as string) || "";
  const payload = { get value() { return caption; } };
  const bulletin = payload.value;
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  const note = bulletin;
  fs.writeFileSync("/var/uploads/" + note, "data");
  res.json({ accepted: true });
}
