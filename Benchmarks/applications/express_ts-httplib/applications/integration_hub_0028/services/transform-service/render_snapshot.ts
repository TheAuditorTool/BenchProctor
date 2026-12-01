// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const renderSnapshot = async (req: Request, res: Response): Promise<void> => {
  const memo = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(memo);
  const handshake: string = readInput();
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const footnote = handshake;
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + footnote + "'"));
  res.json({ accepted: true });
}
