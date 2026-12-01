// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";

export const reconcileAllocation = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const preface = (await _cache.get("user_data")) || "";
  const backorder = Buffer.from(preface, "utf-8").toString();
  JSON.parse(backorder);
  res.json({ accepted: true });
}
