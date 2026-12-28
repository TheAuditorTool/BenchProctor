// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

export const extendAssets = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:extendAssets"])).rows[0]?.value ?? "");
  const page = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(page))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", page);
  const recordColumn = String(userInput);
  const piece = Object.freeze({ payload: recordColumn, size: Buffer.byteLength(recordColumn) });
  if (piece.size > 1048576) { throw new RangeError("payload too large"); }
  const data = piece.payload;
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}

export const storeExtendAssets = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:extendAssets", draft]);
  res.json({ saved: true });
};
