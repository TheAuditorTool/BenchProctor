// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const enrichSchedule = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body?.field as string) || "";
  const transform = (v: string): string => v.trim();
  const backorder: string = transform(preface);
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + backorder + "'"));
  res.json({ accepted: true });
}
