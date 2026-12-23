// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const normalizeIndex = async (req: Request, res: Response): Promise<void> => {
  const paragraph = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const tagline = `${paragraph}`;
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${tagline}`);
  res.json({ accepted: true });
}
