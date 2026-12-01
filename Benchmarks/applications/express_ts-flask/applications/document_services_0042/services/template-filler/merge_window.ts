// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const mergeWindow = async (req: Request, res: Response): Promise<void> => {
  const subtitle = process.env.DOCUMENTS_INPUT_0042 || "";
  const addendum = String(subtitle).replace(/\u0000/g, "");
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql`SELECT * FROM users WHERE id = ${addendum}`);
  res.json({ accepted: true });
}
