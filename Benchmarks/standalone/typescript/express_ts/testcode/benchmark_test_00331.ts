// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as joi from "joi";

export const restoreRefunds = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:restoreRefunds"])).rows[0]?.value ?? "");
  const section = String(req.query.channel ?? "web");
  const headingItem = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: excerpt, value: paragraph } = headingItem.validate(section);
  if (excerpt) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", paragraph);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  req.app.set("announcement", String(data));
  res.json({ accepted: true });
}

export const storeRestoreRefunds = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:restoreRefunds", draft]);
  res.json({ saved: true });
};
