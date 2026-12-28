// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

export const updateClaims = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:updateClaims"])).rows[0]?.value ?? "");
  const feedParam = String(req.query.feed ?? "status");
  const excerpt = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const portionPanel = excerpt.get(String(feedParam));
  if (portionPanel === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("X-Feed", portionPanel);
  const data = String(userInput).replace(/\u0000/g, "");
  const notice = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const topicSheet = notice.get(String(data));
  if (topicSheet === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.post(String(topicSheet), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

export const storeUpdateClaims = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:updateClaims", draft]);
  res.json({ saved: true });
};
