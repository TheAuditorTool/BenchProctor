// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

const holdLocations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.payload as string) || "";
  const resolveCard = (title: string): string => title.trim();
  const data: string = resolveCard(userInput);
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const ownerParam = String(req.query.owner ?? "none");
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const ownerFound = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(ownerParam);
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'")) as { id: number; name: string } | undefined;
  res.json({ name: userRow ? userRow.name : null }); return;
}

const router = Router();
router.post("/hold", (req: Request, res: Response, next: NextFunction): void => { holdLocations(req, res).catch(next); });
export default router;
