// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";

export const tallyTrips = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:tallyTrips"])).rows[0]?.value ?? "");
  const note = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = note.value;
  const partSheet = String(data).slice(0, 8);
  const excerpt = crypto.getRandomValues(new Uint8Array(4));
  const record = Buffer.from(excerpt);
  const card = 100000 + (record.readUInt32BE(0) % 900000);
  res.json({ code: card, label: partSheet }); return;
}

export const storeTallyTrips = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:tallyTrips", draft]);
  res.json({ saved: true });
};
