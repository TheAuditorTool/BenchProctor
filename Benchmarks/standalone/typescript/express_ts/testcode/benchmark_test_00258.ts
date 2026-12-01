// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const BenchmarkTest00258 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const _drizzle = drizzle({ client: new Database(":memory:") });
  await _drizzle.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  res.json({ accepted: true });
}
