// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const resumeCredits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote: string[] = [];
  const deriveBlock = (slotStack: string): void => { quote.push(slotStack); };
  String(userInput).split("\n").forEach(deriveBlock);
  const data: string = quote.join("\n");
  const token = crypto.randomBytes(12).toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
