// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const prunePartner = async (req: Request, res: Response): Promise<void> => {
  const excerpt = process.env.INTEGRATIONS_INPUT_0014 || "";
  const tokens = String(excerpt).split(',').filter((t) => t.length > 0);
  const handshake = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const wording = handshake;
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users ORDER BY " + wording));
  res.json({ accepted: true });
}
