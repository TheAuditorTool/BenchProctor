// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { createClient } from "redis";

const reservePositions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const phrase = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(phrase)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", phrase);
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  const sentenceLine = parseFloat(String(data));
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(sentenceLine));
  res.json({ accepted: true });
}

export default reservePositions;
