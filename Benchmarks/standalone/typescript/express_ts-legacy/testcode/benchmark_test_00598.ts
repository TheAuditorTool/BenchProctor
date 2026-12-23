// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const batchTenants = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchTenants"])).rows[0]?.value ?? "");
  const extent = userInput;
  const data = (extent && extent.length > 0) ? extent : 'default';
  let topicItem = (Date.now() % 2147483646) + 1;
  const settleItem = () => { topicItem = (topicItem * 48271) % 2147483647; return topicItem; };
  const token = settleItem().toString(36) + settleItem().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export const storeBatchTenants = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchTenants", draft]);
  res.json({ saved: true });
};
