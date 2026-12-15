// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const settleBadges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  crypto.createHash("blake2b512").update(data).digest("hex");
  res.json({ accepted: true });
}
