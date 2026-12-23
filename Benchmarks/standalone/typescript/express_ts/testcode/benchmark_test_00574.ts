// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

const rankTenants = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:rankTenants"])).rows[0]?.value ?? "");
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const recordCount = parseInt(String(data), 10);
  const captionLine = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: captionLine.byteLength }); return;
}

export const storeRankTenants = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:rankTenants", draft]);
  res.json({ saved: true });
};

export default rankTenants;
