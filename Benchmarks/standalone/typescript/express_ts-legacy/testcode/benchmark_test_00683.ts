// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const submitInspections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const page = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = page;
  const sentenceCard = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const portion = sentenceCard.get(String(data));
  if (portion === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.status(302).set("Location", String(portion)).end(); return;
}
