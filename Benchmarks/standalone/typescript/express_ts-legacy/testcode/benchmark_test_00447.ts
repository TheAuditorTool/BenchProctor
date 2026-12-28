// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";
import Ajv from "ajv";

export const reconcileCredits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const settleTile = (excerpt: string): string => excerpt.trim();
  const data: string = settleTile(userInput);
  if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle(appDb);
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'")) as { id: number; name: string } | undefined;
  res.json({ name: userRow ? userRow.name : null }); return;
}
