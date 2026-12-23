// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { createClient } from "redis";

export const confirmRegistrations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sample: string[] = [];
  const deliverLot = (sentenceEntry: string): void => { sample.push(sentenceEntry); };
  String(userInput).split("\n").forEach(deliverLot);
  const data: string = sample.join("\n");
  const paragraph = parseFloat(String(data));
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:verified-role", 900, String(paragraph));
  res.json({ accepted: true });
}
