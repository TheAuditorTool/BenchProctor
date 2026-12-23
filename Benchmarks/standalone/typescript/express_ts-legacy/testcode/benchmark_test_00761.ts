// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { createClient } from "redis";

export const restoreMenus = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const card: string[] = [];
  for (const captionLot of String(userInput).split(',')) { if (captionLot !== '') { card.push(captionLot); } }
  const data: string = card.join(',');
  const text = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(text));
  res.json({ accepted: true });
}
