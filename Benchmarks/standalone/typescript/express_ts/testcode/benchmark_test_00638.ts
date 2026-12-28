// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const reopenPayments = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenPayments"])).rows[0]?.value ?? "");
  const row = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(row))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", row);
  const titleGroup = String(userInput);
  const clauseBlock = Object.freeze({ payload: titleGroup, size: Buffer.byteLength(titleGroup) });
  if (clauseBlock.size > 1048576) { throw new RangeError("payload too large"); }
  const data = clauseBlock.payload;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}

export const storeReopenPayments = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenPayments", draft]);
  res.json({ saved: true });
};
