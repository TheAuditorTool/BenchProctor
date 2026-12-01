// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as nodeUtil from "util";
import { createClient } from "redis";

export const rotateThreshold = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const memo = (await _cache.get("user_data")) || "";
  const handshake = nodeUtil.format("%s", memo);
  net.connect(80, new URL(String(handshake)).hostname);
  res.json({ accepted: true });
}
