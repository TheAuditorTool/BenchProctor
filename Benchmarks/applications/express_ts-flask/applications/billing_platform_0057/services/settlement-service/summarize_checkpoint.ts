// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";

export const summarizeCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const caption = (await _cache.get("user_data")) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(caption) });
  const remittance = options.value;
  const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  await fetch(String(dunning), { redirect: "manual" });
  res.json({ accepted: true });
}
