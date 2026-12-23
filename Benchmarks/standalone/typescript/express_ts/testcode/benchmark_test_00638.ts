// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const trackDonations = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:trackDonations"])).rows[0]?.value ?? "");
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  let quote;
  try { quote = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  if (!quote || !quote.address || typeof quote.address.city !== "string") { res.status(422).json({ error: "address missing" }); return; }
  const extentStack = quote.address.city.toUpperCase();
  res.json({ city: extentStack }); return;
}

export const storeTrackDonations = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:trackDonations", draft]);
  res.json({ saved: true });
};
