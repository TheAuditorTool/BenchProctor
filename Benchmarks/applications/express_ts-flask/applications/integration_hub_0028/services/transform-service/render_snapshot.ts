// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const renderSnapshot = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers["x-custom-header"] as string) || "";
  const handshake = nodeUtil.format("%s", memo);
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql`SELECT id, name FROM users WHERE name = ${handshake}`);
  res.json({ accepted: true });
}
