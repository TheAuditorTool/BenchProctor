// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Database from "better-sqlite3";
import Ajv from "ajv";

export const confirmContracts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const transform = (v: string): string => v.trim();
  const data: string = transform(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users ORDER BY " + processed).all();
  res.json({ accepted: true });
}
