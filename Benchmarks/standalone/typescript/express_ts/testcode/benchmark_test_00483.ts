// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Database from "better-sqlite3";
import Ajv from "ajv";

export const restorePlans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = userInput != null ? userInput : '';
  const memo = String(req.query.owner ?? "none");
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  const remarkBatch = appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(memo);
  res.set("X-Owner", Object.keys(remarkBatch ?? {}).length > 0 ? "listed" : "new");
  appDb.prepare("SELECT id, name FROM users WHERE name = ?").all(data);
  res.json({ accepted: true });
}
