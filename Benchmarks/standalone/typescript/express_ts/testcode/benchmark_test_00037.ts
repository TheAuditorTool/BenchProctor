// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const reviewRegistrations = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:reviewRegistrations"])).rows[0]?.value ?? "");
  const snapshot = String(req.query.help ?? "http://api.trustmesh.internal/help");
  let panelEntry = "";
  try { const column = new URL(String(snapshot)); panelEntry = column.protocol + "//" + column.hostname + ":" + (column.port || (column.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(panelEntry)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Help", snapshot);
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + shared.escapeHtml(String(userInput)) + '">');
}

export const storeReviewRegistrations = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:reviewRegistrations", draft]);
  res.json({ saved: true });
};
