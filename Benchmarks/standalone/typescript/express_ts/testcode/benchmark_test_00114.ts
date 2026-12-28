// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const pinPrices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const outline = String(userInput);
  const blockCard = Object.freeze({ payload: outline, size: Buffer.byteLength(outline) });
  if (blockCard.size > 1048576) { throw new RangeError("payload too large"); }
  const data = blockCard.payload;
  const section = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => section[Math.floor(Math.random() * section.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

export default pinPrices;
