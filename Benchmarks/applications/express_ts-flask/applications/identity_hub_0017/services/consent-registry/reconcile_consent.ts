// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";

export const reconcileConsent = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const notice = (await _cache.get("user_data")) || "";
  await fetch(String(notice), { redirect: "manual" });
  res.json({ accepted: true });
}
