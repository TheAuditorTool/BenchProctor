// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Database from "better-sqlite3";

export const reserveReturns = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const page: string[] = [];
  for (const clausePage of String(userInput).split(',')) { if (clausePage !== '') { page.push(clausePage); } }
  const data: string = page.join(',');
  const sheet = parseInt(String(data), 10);
  const caption = String(req.query.owner ?? "none");
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const excerpt = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(caption);
  res.set("X-Owner", Object.keys(excerpt ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + sheet + "'").all();
  res.json({ accepted: true });
}
