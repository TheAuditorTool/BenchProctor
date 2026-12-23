// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const reopenDonations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const record = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: blockLine, value: listing } = record.validate(data);
  if (blockLine) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(listing), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
