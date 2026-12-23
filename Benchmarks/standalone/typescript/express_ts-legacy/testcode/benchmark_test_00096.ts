// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const notifyFleets = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:notifyFleets"])).rows[0]?.value ?? "");
  const caption = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = caption.value;
  res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ accepted: true });
}

export const storeNotifyFleets = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:notifyFleets", draft]);
  res.json({ saved: true });
};
