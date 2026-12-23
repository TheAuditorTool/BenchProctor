// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const resolveSession = async (req: Request, res: Response): Promise<void> => {
  const subtitle = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const persona = `${subtitle}`;
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${persona}`);
  res.json({ accepted: true });
}
