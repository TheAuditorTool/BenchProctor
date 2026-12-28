// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";
import axios from "axios";

export const annotateConfig = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const memo = (await _cache.get("user_data")) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(memo).split("\n").forEach(collect);
  const remittance: string = lines.join("\n");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const arrears = destinations.get(String(remittance));
  if (arrears === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await axios.head(String(arrears), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
