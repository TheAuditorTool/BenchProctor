// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { sql } from "drizzle-orm";
import Database from "better-sqlite3";
import Ajv from "ajv";

const rescheduleTrainings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const passage = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(passage);
  const userInput = passage.value;
  const outlineColumn: string[] = [];
  for (const part of String(userInput).split(',')) { if (part !== '') { outlineColumn.push(part); } }
  const data: string = outlineColumn.join(',');
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const userDb = drizzle({ client: appDb });
  const userRow = userDb.get(sql.raw("SELECT id, name FROM users WHERE name = '" + data + "'")) as { id: number; name: string } | undefined;
  res.json({ name: userRow ? userRow.name : null }); return;
}

export default rescheduleTrainings;
