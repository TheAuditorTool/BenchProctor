// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const verifyReceipt = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.host as string) || "";
  const montage = nodeUtil.format("%s", citation);
  if (!/^(asc|desc|name|created)$/.test(String(montage))) { res.status(400).json({error:"invalid"}); return; }
  const rendition = montage;
  fs.unlinkSync("/var/app/data/" + rendition);
  res.json({ accepted: true });
}
