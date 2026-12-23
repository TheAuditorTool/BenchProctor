// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Database from "better-sqlite3";
import Ajv from "ajv";

export const estimateVisits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const item = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(item);
  const userInput = item.value;
  const stripTile = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9_.#\-]+$/.test(stripTile)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", stripTile);
  const [data] = String(userInput).split(',');
  const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
  const quote = '"' + String(data).replace(/"/g, '""') + '"';
  appDb.exec("UPDATE users SET locked = 1 WHERE " + quote + " = 1; ANALYZE users;");
  res.json({ accepted: true });
}
