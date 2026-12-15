// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";

export const fetchConfig = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const caption = (await _cache.get("user_data")) || "";
  const _input = String(caption);
  let byline;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': byline = _input.normalize('NFC'); break;
    default: byline = _input; break;
  }
  const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(byline));
  await fetch(String(addendum), { redirect: "manual" });
  res.json({ accepted: true });
}
