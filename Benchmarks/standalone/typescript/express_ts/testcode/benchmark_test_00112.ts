// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const unlockRegistrations = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:unlockRegistrations"])).rows[0]?.value ?? "");
  const portion = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = portion.value;
  const blockPiece = String(data).slice(0, 8);
  const excerpt = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code: excerpt, label: blockPiece }); return;
}

export const storeUnlockRegistrations = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:unlockRegistrations", draft]);
  res.json({ saved: true });
};
