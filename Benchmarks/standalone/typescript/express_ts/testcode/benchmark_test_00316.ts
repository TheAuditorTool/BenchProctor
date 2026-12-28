// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { Script } from "node:vm";

const settleBookings = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:settleBookings"])).rows[0]?.value ?? "");
  const column = String(req.query.scale ?? "1.5");
  const paragraphRecord = parseFloat(String(column));
  res.set("X-Scale", String(paragraphRecord));
  const data = [String(userInput), ""].filter((memo) => memo.length > 0)[0] ?? "";
  const postingUnit = parseFloat(String(data));
  new Script(String(postingUnit)).runInNewContext({ Math });
  res.json({ accepted: true });
}

export const storeSettleBookings = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:settleBookings", draft]);
  res.json({ saved: true });
};

export default settleBookings;
