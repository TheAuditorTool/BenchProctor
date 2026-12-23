// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const priceGuests = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = String(req.query.format ?? "short");
  const columnLot = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: detail, value: paragraph } = columnLot.validate(topic);
  if (detail) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", paragraph);
  const panel: string[] = [];
  for (const draftEntry of String(userInput).split(',')) { if (draftEntry !== '') { panel.push(draftEntry); } }
  const data: string = panel.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
