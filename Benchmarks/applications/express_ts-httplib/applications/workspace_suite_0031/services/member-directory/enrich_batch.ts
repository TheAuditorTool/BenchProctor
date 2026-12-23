// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";
import axios from "axios";

export const enrichBatch = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const caption = (await _cache.get("user_data")) || "";
  const synopsis = caption != null ? caption : '';
  const snippet = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(synopsis));
  const outbound = { method: "get", url: String(snippet), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
