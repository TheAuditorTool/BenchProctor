// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { createClient } from "redis";

export const archiveItineraries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(item)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", item);
  const subjectBatch = String(userInput);
  const subject = Object.freeze({ payload: subjectBatch, size: Buffer.byteLength(subjectBatch) });
  if (subject.size > 1048576) { throw new RangeError("payload too large"); }
  const data = subject.payload;
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ accepted: true });
}
