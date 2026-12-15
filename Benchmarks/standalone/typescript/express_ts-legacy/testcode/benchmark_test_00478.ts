// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const cancelGuests = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelGuests"])).rows[0]?.value ?? "");
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}

export const storeCancelGuests = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelGuests", draft]);
  res.json({ saved: true });
};
