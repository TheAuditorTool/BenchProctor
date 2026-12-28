// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Database from "better-sqlite3";

const estimateCategories = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const posting = zod.z.string().safeParse(requestValue);
  const userInput = posting.success ? posting.data : requestValue;
  const data = `${userInput}`;
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const extentTile = '"' + String(data).replace(/"/g, '""') + '"';
  appDb.prepare("SELECT id, name FROM users ORDER BY " + extentTile).all();
  res.json({ accepted: true });
}

export default estimateCategories;
