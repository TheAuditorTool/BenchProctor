// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";

const restoreStores = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:restoreStores"])).rows[0]?.value ?? "");
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ accepted: true });
}

export const storeRestoreStores = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:restoreStores", draft]);
  res.json({ saved: true });
};

export default restoreStores;
