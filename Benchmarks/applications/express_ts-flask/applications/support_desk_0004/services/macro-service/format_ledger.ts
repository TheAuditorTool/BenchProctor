// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const formatLedger = async (req: Request, res: Response): Promise<void> => {
  const passage = process.env.SUPPORT_INPUT_0004 || "";
  const _raw = passage;
  const grievance = (_raw && _raw.length > 0) ? _raw : 'default';
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql`SELECT * FROM users WHERE id = ${grievance}`);
  res.json({ accepted: true });
}
