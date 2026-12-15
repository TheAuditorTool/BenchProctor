// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import { createClient } from "redis";

export const exportProfile = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const snippet = (await _cache.get("user_data")) || "";
  const note = snippet != null ? snippet : '';
  if (!/^(asc|desc|name|created)$/.test(String(note))) { res.status(400).json({error:"invalid"}); return; }
  const citation = note;
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users ORDER BY " + citation));
  res.json({ accepted: true });
}
