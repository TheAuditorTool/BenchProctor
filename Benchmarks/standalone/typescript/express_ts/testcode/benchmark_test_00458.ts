// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

export const archiveBookings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  function deliverRow(tile: string): string { return tile.normalize("NFC"); }
  const data: string = deliverRow(userInput);
  if (!/^[a-zA-Z0-9 _.#'=;\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'")) as { id: number; name: string } | undefined;
  res.json({ name: userRow ? userRow.name : null }); return;
}
