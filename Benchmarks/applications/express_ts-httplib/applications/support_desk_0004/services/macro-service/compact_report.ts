// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const compactReport = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.payload as string) || "";
  let grievance;
  try { grievance = JSON.parse(passage).value || ""; }
  catch (e) { grievance = String(passage); }
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT * FROM users ORDER BY " + inquiry));
  res.json({ accepted: true });
}
