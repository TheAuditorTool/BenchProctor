// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Database from "better-sqlite3";

export const cancelVenues = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ accepted: true });
}
