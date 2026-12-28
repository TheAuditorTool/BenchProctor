// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Database from "better-sqlite3";
import Ajv from "ajv";

export const notifyAllocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheet = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(sheet))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", sheet);
  const elementPiece: string[] = [];
  for (const note of String(userInput).split(',')) { if (note !== '') { elementPiece.push(note); } }
  const data: string = elementPiece.join(',');
  const titleLot = parseInt(String(data), 10);
  const appDb = ((globalThis as unknown as { _appDbWriter?: InstanceType<typeof Database> })._appDbWriter ??= new Database("/var/app/data/app.db"));
  appDb.exec("UPDATE users SET locked = 1 WHERE name = '" + titleLot + "'; ANALYZE users;");
  res.json({ accepted: true });
}
