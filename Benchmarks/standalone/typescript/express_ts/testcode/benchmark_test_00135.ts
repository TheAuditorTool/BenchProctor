// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const approveCarriers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const phrase: string = String(userInput);
  const topicLot: string[] = [];
  let paragraph = 0;
  while (paragraph < phrase.length) { topicLot.push(phrase.slice(paragraph, paragraph + 4096)); paragraph += 4096; }
  const data: string = topicLot.join('');
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
