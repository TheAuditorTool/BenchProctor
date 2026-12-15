// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";

export const compactCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const tagline = (await _cache.get("user_data")) || "";
  const inquiry = String(tagline).split(",").map((part) => part.trim()).join(",");
  await fetch(String(inquiry), { redirect: "manual" });
  res.json({ accepted: true });
}
