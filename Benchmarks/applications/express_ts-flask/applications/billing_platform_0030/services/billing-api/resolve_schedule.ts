// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import { createClient } from "redis";

export const resolveSchedule = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const snippet = (await _cache.get("user_data")) || "";
  const _raw = snippet;
  const arrears = (_raw && _raw.length > 0) ? _raw : 'default';
  http.get(arrears);
  res.json({ accepted: true });
}
