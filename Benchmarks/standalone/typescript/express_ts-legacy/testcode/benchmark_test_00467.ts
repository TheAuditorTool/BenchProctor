// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as https from "https";

export const reopenReservations = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reopenReservations"])).rows[0]?.value ?? "");
  const heading: string[] = [];
  for (const titleStack of String(userInput).split(',')) { if (titleStack !== '') { heading.push(titleStack); } }
  const data: string = heading.join(',');
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ accepted: true });
}

export const storeReopenReservations = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reopenReservations", draft]);
  res.json({ saved: true });
};
