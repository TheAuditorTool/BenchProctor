// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";
import axios from "axios";

export const enrichHeader = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const tagline = (await _cache.get("user_data")) || "";
  const [bulletin] = String(tagline).split(',');
  const subject = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
  await axios.create({ baseURL: String(subject), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
