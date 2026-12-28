// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Database from "better-sqlite3";
import Ajv from "ajv";

export const reviewContracts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const page = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(page))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", page);
  const clausePanel: string[] = [];
  for (const excerpt of String(userInput).split(',')) { if (excerpt !== '') { clausePanel.push(excerpt); } }
  const data: string = clausePanel.join(',');
  const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + data + "'; ANALYZE users;");
  res.json({ accepted: true });
}
