// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import { createClient } from "redis";

export const reconcileProfile = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const passage = (await _cache.get("user_data")) || "";
  const persona = String(passage).split(",").map((part) => part.trim()).join(",");
  const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const caption = destinations.get(String(persona));
  if (caption === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(caption)).hostname, () => probe.close());
  res.json({ accepted: true });
}
