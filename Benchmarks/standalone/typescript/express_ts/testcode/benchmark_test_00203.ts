// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as nodeUtil from "util";

export const reconcileAddresses = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reconcileAddresses"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

export const storeReconcileAddresses = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reconcileAddresses", draft]);
  res.json({ saved: true });
};
