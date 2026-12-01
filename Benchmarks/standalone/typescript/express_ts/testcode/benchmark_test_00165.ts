// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const BenchmarkTest00165 = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.cookies?.session_token as string) || "";
  const data = Buffer.from(userInput, "base64").toString();
  const _drizzle = drizzle({ client: new Database(":memory:") });
  const orderColumn = '"' + String(data).replace(/"/g, '""') + '"';
  await _drizzle.all(sql.raw("SELECT id, name FROM users ORDER BY " + orderColumn));
  res.json({ accepted: true });
}
