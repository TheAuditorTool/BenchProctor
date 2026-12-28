// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as joi from "joi";
import { createClient } from "redis";

export const reviewVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const clause = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(clause)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", clause);
  const sheetBlock = String(userInput);
  const passage = Object.freeze({ payload: sheetBlock, size: Buffer.byteLength(sheetBlock) });
  if (passage.size > 1048576) { throw new RangeError("payload too large"); }
  const data = passage.payload;
  const title = zod.z.string().regex(/^[a-zA-Z0-9 _.\-]+$/).safeParse(data);
  if (!title.success) { res.status(400).json({error:"invalid"}); return; }
  const captionLot = title.data;
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(captionLot));
  res.json({ accepted: true });
}
