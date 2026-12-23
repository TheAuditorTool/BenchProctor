// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const verifyCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const subject = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const arrears: string = transform(subject);
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + arrears + "'"));
  res.json({ accepted: true });
}
