// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const submitItineraries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const field: string = String(userInput);
  const chunkRecord: string[] = [];
  let clause = 0;
  while (clause < field.length) { chunkRecord.push(field.slice(clause, clause + 4096)); clause += 4096; }
  const data: string = chunkRecord.join('');
  const digest = await crypto.subtle.digest("SHA-1", Buffer.from(String(data)));
  res.json({ fingerprint: Buffer.from(digest).toString("hex") }); return;
}
