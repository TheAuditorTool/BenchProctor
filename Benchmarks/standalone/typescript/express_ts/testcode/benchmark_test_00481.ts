// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const finalizeDevices = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const card = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(card))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", card);
  const arrangeRow = (portionExtent: string): string => portionExtent.trim();
  const data: string = arrangeRow(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const chunk = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users ORDER BY " + chunk + " LIMIT 1")) as { id: number; name: string } | undefined;
  res.json({ name: userRow ? userRow.name : null }); return;
}
