// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const updateDiscounts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body?.payload as string) || "";
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (recordException) { data = String(userInput); }
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql`SELECT id, name FROM users WHERE name = ${data}`) as { id: number; name: string } | undefined;
  res.json({ name: userRow ? userRow.name : null }); return;
}
