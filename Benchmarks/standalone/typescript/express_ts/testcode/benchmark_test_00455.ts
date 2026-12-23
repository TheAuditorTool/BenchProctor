// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { createClient } from "redis";

export const settlePledges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = String(req.query.compact ?? "false");
  const blockEntry = ["true", "1", "yes", "on"].includes(String(listing).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", blockEntry);
  const data = String(userInput).split(",").map((paragraph) => paragraph.trim()).join(",");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(data));
  res.json({ accepted: true });
}
