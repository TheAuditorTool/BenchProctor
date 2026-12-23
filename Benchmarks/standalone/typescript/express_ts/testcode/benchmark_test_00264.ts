// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";

const splitCollections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(passage))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", passage);
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + userInput + "'")) as { id: number; name: string } | undefined;
  res.json({ name: userRow ? userRow.name : null }); return;
}

export default splitCollections;
