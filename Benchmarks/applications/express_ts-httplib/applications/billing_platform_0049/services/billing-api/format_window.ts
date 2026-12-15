// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";

export const formatWindow = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const citation = (await _cache.get("user_data")) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const dunning: string = normalize(citation);
  const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dunning));
  await fetch(String(remittance), { redirect: "manual" });
  res.json({ accepted: true });
}
