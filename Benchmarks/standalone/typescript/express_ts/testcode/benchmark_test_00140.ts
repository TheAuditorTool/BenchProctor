// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const transferVenues = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:transferVenues"])).rows[0]?.value ?? "");
  const phrase = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let sectionLot = "";
  try { const block = new URL(String(phrase)); sectionLot = block.protocol + "//" + block.hostname + ":" + (block.port || (block.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(sectionLot)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", phrase);
  const pageItem = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const sampleStack = pageItem.get(String(userInput));
  if (sampleStack === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(sampleStack)) + '">');
}

export const storeTransferVenues = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:transferVenues", draft]);
  res.json({ saved: true });
};
