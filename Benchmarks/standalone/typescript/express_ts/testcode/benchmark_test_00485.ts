// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { createClient } from "redis";

export const reviewPromotions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const section = String(userInput);
  const sentenceLine = Object.freeze({ payload: section, size: Buffer.byteLength(section) });
  if (sentenceLine.size > 1048576) { throw new RangeError("payload too large"); }
  const data = sentenceLine.payload;
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ accepted: true });
}
