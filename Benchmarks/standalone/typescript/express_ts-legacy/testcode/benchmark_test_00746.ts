// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";

export const detailPeriods = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailPeriods"])).rows[0]?.value ?? "");
  const summary: string[] = [];
  summary.push(String(userInput));
  const data = summary.join("");
  const summaryRow = crypto.getCipherInfo(String(data))!.keyLength;
  res.json({ keyLength: summaryRow }); return;
}

export const storeDetailPeriods = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailPeriods", draft]);
  res.json({ saved: true });
};
