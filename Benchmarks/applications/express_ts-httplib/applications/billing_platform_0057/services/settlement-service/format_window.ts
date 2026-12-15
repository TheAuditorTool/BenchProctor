// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";

export const formatWindow = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const caption = (await _cache.get("user_data")) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const remittance: string = normalize(caption);
  await fetch(String(remittance), { redirect: "manual" });
  res.json({ accepted: true });
}
