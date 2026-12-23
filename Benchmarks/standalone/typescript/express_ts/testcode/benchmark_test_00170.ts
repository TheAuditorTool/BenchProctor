// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const submitSuppliers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(req.query.format ?? "short");
  const segmentRow = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: listing, value: panel } = segmentRow.validate(paragraph);
  if (listing) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", panel);
  const sample: string[] = [];
  for (const noticeBatch of String(userInput).split(',')) { if (noticeBatch !== '') { sample.push(noticeBatch); } }
  const data: string = sample.join(',');
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
