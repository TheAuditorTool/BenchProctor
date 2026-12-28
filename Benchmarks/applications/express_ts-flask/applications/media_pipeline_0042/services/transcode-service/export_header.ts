// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const exportHeader = async (req: Request, res: Response): Promise<void> => {
  const remark = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  let rendition;
  try { rendition = JSON.parse(remark).value || ""; }
  catch (e) { rendition = String(remark); }
  if (!/^(asc|desc|name|created)$/.test(String(rendition))) { res.status(400).json({error:"invalid"}); return; }
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT * FROM users ORDER BY " + rendition));
  res.json({ accepted: true });
}
