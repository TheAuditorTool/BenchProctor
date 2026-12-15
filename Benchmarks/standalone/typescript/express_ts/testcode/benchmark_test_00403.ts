// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

export const listCourses = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:listCourses"])).rows[0]?.value ?? "");
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  const resolved = path.resolve("/var/app/data", data);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const checkedPath = resolved;
  fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}

export const storeListCourses = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:listCourses", draft]);
  res.json({ saved: true });
};
