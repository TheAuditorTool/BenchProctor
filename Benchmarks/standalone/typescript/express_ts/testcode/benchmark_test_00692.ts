// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import * as joi from "joi";

export const splitAddresses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const card = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: itemTile, value: paragraph } = card.validate(data);
  if (itemTile) { res.status(400).json({error:"invalid"}); return; }
  req.app.locals.announcement = String(paragraph);
  res.json({ accepted: true });
}
