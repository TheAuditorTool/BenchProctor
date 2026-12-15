// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import { createClient } from "redis";

export const summarizeThreshold = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const heading = (await _cache.get("user_data")) || "";
  const backorder = String(heading).split(/[ \t]+/).join(" ");
  const _record = JSON.parse(backorder);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
