// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const rescheduleBadges = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const chunks: string[] = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
