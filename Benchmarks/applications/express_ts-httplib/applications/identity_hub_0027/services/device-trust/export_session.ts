// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";

export const exportSession = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subtitle = (await _cache.get("user_data")) || "";
  const _raw = subtitle;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  await fetch(String(excerpt), { redirect: "manual" });
  res.json({ accepted: true });
}
