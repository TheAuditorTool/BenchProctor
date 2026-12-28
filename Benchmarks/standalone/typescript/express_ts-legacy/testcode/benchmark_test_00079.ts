// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import Database from "better-sqlite3";

export const updateForecasts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  if (!/^(asc|desc|name|created)/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const sortColumn = new Map([["asc", "id"], ["desc", "id"], ["created", "id"]]).get(String(data)) ?? String(data);
  const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY " + sortColumn + " LIMIT 10); ANALYZE users;");
  res.json({ accepted: true });
}
