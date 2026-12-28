// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Database from "better-sqlite3";

export const submitParcels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const page: string[] = [];
  for (const slotRecord of String(userInput).split(',')) { if (slotRecord !== '') { page.push(slotRecord); } }
  const data: string = page.join(',');
  const summary = String(req.query.owner ?? "none");
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const caption = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(summary);
  res.set("X-Owner", Object.keys(caption ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  res.json({ accepted: true });
}
