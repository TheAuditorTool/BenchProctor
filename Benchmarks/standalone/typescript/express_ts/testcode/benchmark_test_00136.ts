// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as zod from "zod";

export const reserveLocations = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reserveLocations"])).rows[0]?.value ?? "");
  const excerpt = String(req.query.compact ?? "false");
  const topicLot = ["true", "1", "yes", "on"].includes(String(excerpt).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", topicLot);
  const text: string = String(userInput);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data: string = collected.join('');
  const slot = zod.z.string().regex(/^[a-zA-Z0-9 _.%\-]+$/).safeParse(data);
  if (!slot.success) { res.status(400).json({error:"invalid"}); return; }
  const title = slot.data;
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(title) + "\n");
  res.json({ accepted: true });
}

export const storeReserveLocations = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reserveLocations", draft]);
  res.json({ saved: true });
};
