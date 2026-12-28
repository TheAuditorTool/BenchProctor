// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { Script } from "node:vm";

export const priceReceipts = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:priceReceipts"])).rows[0]?.value ?? "");
  const memo = String(req.query.scale ?? "1.5");
  const segmentGroup = parseFloat(String(memo));
  res.set("X-Scale", String(segmentGroup));
  const data = [String(userInput), ""].filter((tile) => tile.length > 0)[0] ?? "";
  new Script(String(data)).runInNewContext({ Math });
  res.json({ accepted: true });
}

export const storePriceReceipts = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:priceReceipts", draft]);
  res.json({ saved: true });
};
