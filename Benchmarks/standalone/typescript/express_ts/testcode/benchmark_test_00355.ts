// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const assignItineraries = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const paragraph = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(paragraph))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", paragraph);
  const parts: string[] = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { parts.push(token); } }
  const data: string = parts.join(',');
  const entrySheet = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: phrase, value: extentLot } = entrySheet.validate(data);
  if (phrase) { res.status(400).json({error:"invalid"}); return; }
  req.session.data = String(extentLot);
  res.json({ accepted: true });
}
