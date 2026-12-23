// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const rescheduleVouchers = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rescheduleVouchers"])).rows[0]?.value ?? "");
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const recordCount = parseInt(String(data), 10);
  const note = (recordCount * 64) >>> 0;
  if (note !== recordCount * 64) { res.status(400).json({ error: "result out of range" }); return; }
  const quoteStack = new ArrayBuffer(note);
  res.json({ allocated: quoteStack.byteLength }); return;
}

export const storeRescheduleVouchers = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rescheduleVouchers", draft]);
  res.json({ saved: true });
};
