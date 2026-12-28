// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const formatSnapshot = async (req: Request, res: Response): Promise<void> => {
  const headline = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const disbursement = String(headline).replace(/\u0000/g, "");
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT * FROM users WHERE id = '" + disbursement + "'"));
  res.json({ accepted: true });
}
