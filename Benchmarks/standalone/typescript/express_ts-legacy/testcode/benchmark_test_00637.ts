// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

export const detailForecasts = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:detailForecasts"])).rows[0]?.value ?? "");
  const data = userInput != null ? userInput : '';
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await axios.create({ baseURL: String(processed), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}

export const storeDetailForecasts = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:detailForecasts", draft]);
  res.json({ saved: true });
};
