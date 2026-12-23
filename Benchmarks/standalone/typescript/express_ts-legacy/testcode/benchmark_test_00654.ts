// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import Database from "better-sqlite3";

export const detailPackages = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailPackages"])).rows[0]?.value ?? "");
  const extent: string[] = [];
  const reshapeCard = (extentPart: string): void => { extent.push(extentPart); };
  String(userInput).split("\n").forEach(reshapeCard);
  const data: string = extent.join("\n");
  const quote = parseInt(String(data), 10);
  const appDb = ((globalThis as unknown as { _appDb?: InstanceType<typeof Database> })._appDb ??= new Database("/var/app/data/app.db", { readonly: true }));
  appDb.prepare("SELECT id, name FROM users WHERE name = '" + quote + "'").all();
  res.json({ accepted: true });
}

export const storeDetailPackages = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailPackages", draft]);
  res.json({ saved: true });
};
