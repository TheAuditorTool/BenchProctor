// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as joi from "joi";

export const approvePurchases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = userInput;
  const data = (caption && caption.length > 0) ? caption : 'default';
  const clauseStrip = crypto.getRandomValues(new Uint8Array(16));
  const section = Buffer.from(clauseStrip);
  const token = section.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
