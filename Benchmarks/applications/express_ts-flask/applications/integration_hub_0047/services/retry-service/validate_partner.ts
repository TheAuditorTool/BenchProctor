// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import { createClient } from "redis";

export const validatePartner = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subtitle = (await _cache.get("user_data")) || "";
  let _host = "";
  try { _host = new URL(String(subtitle)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const notice = subtitle;
  net.connect(80, new URL(String(notice)).hostname);
  res.json({ accepted: true });
}
