// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";
import { escapeIdentifier } from "pg";

export const summarizePledges = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const page = drizzle(new Database(":memory:"));
  await page.run(sql.raw("SELECT * FROM users ORDER BY " + escapeIdentifier(String(data))));
  res.json({ accepted: true });
}
