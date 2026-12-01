// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import { createClient } from "redis";

export const reconcileReport = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const caption = (await _cache.get("user_data")) || "";
  const montage = nodeUtil.format("%s", caption);
  JSON.parse(montage);
  res.json({ accepted: true });
}
