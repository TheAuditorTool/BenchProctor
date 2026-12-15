// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const settleCategories = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleCategories"])).rows[0]?.value ?? "");
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  res.redirect(data);
}

export const storeSettleCategories = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleCategories", draft]);
  res.json({ saved: true });
};
