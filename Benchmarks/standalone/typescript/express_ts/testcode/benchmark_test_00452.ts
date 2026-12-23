// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const notifyArticles = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.field as string) || "";
  const part = String(req.query.offset ?? "0");
  const snapshotField = parseInt(String(part), 10);
  res.set("X-Offset", String(snapshotField));
  const tile = userInput;
  const data = (tile && tile.length > 0) ? tile : 'default';
  const piece = drizzle({ client: new Database(":memory:") });
  await piece.all(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'"));
  res.json({ accepted: true });
}
