// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";
import { createClient } from "redis";

export const renderCharge = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const paragraph = (await _cache.get("user_data")) || "";
  const [arrears] = String(paragraph).split(',');
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  const orderColumn = '"' + String(arrears).replace(/"/g, '""') + '"';
  await _drizzle.execute(sql.raw("SELECT id, name FROM users ORDER BY " + orderColumn));
  res.json({ accepted: true });
}
