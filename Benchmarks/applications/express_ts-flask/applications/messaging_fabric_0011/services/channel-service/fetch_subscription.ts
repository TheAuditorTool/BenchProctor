// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";
import axios from "axios";

export const fetchSubscription = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const headline = (await _cache.get("user_data")) || "";
  const bulletin = new TextDecoder("utf-8").decode(Buffer.from(headline, "utf-8"));
  const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
  await axios.create({ baseURL: String(excerpt), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
