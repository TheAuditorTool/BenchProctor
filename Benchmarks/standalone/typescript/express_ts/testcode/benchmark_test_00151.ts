// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";

export const batchVehicles = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:batchVehicles"])).rows[0]?.value ?? "");
  const data = nodeUtil.format("%s", userInput);
  const quote = String(data);
  if (!quote.startsWith("/") || quote.startsWith("//") || quote.includes("\\") || /[\x00-\x20]/.test(quote)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(quote)) + '">');
}

export const storeBatchVehicles = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:batchVehicles", draft]);
  res.json({ saved: true });
};
