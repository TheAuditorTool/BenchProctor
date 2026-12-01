// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { createClient } from "redis";

export const publishRecord = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subtitle = (await _cache.get("user_data")) || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { parts.push(token); }
  const bulletin: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { res.status(400).json({error:"invalid"}); return; }
  const transcript = bulletin;
  await db.query("SELECT * FROM users ORDER BY " + transcript);
  res.json({ accepted: true });
}
