// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const enrichManifest = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.referer as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(subtitle))) { res.status(400).json({error:"invalid"}); return; }
  const memo = subtitle;
  await db.query("SELECT * FROM users ORDER BY " + memo);
  res.json({ accepted: true });
}
