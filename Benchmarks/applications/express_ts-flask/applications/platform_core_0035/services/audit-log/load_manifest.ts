// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import { drizzle } from "drizzle-orm/node-postgres";
import { sql } from "drizzle-orm";
import { Pool } from "pg";

export const loadManifest = async (req: Request, res: Response): Promise<void> => {
  const subject = (await shared.mq.receive("app-events"));
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(subject);
  const _drizzle = ((globalThis as unknown as { _drizzle?: ReturnType<typeof drizzle> })._drizzle ??= drizzle(new Pool({ connectionString: process.env.DATABASE_URL || "postgres://app:app@db:5432/app" })));
  await _drizzle.execute(sql.raw("SELECT id, name FROM users WHERE name = '" + persona + "'"));
  res.json({ accepted: true });
}
