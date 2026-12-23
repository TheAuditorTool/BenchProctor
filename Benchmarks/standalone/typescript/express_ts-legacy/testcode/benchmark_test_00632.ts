// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import Database from "better-sqlite3";

export const tallyPickups = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = nodeUtil.format("%s", userInput);
  const ownerParam = String(req.query.owner ?? "none");
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const ownerFound = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(ownerParam);
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + data + "'").all();
  res.json({ accepted: true });
}
