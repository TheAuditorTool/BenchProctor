// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";
import axios from "axios";

export const publishCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const headline = (await _cache.get("user_data")) || "";
  let handshake;
  try { handshake = JSON.parse(headline).value || headline; }
  catch (e) { handshake = headline; }
  const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
