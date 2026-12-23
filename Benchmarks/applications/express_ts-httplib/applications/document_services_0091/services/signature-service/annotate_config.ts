// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const annotateConfig = async (req: Request, res: Response): Promise<void> => {
  const tagline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(tagline).split("\n").forEach(collect);
  const addendum: string = lines.join("\n");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(addendum)) { res.status(400).json({error:"invalid"}); return; }
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle({ client: new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" }) }));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + addendum + "'"));
  res.json({ accepted: true });
}
