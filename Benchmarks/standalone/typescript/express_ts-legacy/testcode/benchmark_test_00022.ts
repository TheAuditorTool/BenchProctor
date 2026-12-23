// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Database from "better-sqlite3";

export const rescheduleOrders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline: string[] = [];
  for (const pageGroup of String(userInput).split(',')) { if (pageGroup !== '') { outline.push(pageGroup); } }
  const data: string = outline.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const ownerParam = String(req.query.owner ?? "none");
  const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
  const page = '"' + String(ownerParam).replace(/"/g, '""') + '"';
  const ownerFound = appDb.exec("UPDATE users SET locked = 1 WHERE " + page + " = 1; ANALYZE users;");
  res.set("X-Owner", Object.keys(ownerFound ?? {}).length > 0 ? "listed" : "new");
  appDb.exec("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY " + data + " LIMIT 10); ANALYZE users;");
  res.json({ accepted: true });
}
