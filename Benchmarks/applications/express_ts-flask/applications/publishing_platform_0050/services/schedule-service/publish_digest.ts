// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const publishDigest = async (req: Request, res: Response): Promise<void> => {
  const synopsis = process.env.PUBLISHING_INPUT_0050 || "";
  const _raw = synopsis;
  const byline = (_raw && _raw.length > 0) ? _raw : 'default';
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + byline + "'"));
  res.json({ accepted: true });
}
