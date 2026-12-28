// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";
import { createClient } from "redis";

const closePatients = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(note)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", note);
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ accepted: true });
}

const router = Router();
router.post("/close", closePatients);
export default router;
