// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

const ratePromotions = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:ratePromotions"])).rows[0]?.value ?? "");
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}

export const storeRatePromotions = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:ratePromotions", draft]);
  res.json({ saved: true });
};

export default ratePromotions;
