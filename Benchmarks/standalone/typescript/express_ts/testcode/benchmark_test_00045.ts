// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const duplicateLeads = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(req.query.account ?? "none");
  const outlineSlip = String(memo).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("account " + outlineSlip);
  const slot = String(userInput);
  const title = Object.freeze({ payload: slot, size: Buffer.byteLength(slot) });
  if (title.size > 1048576) { throw new RangeError("payload too large"); }
  const data = title.payload;
  console.info("user action: " + String(data));
  res.json({ accepted: true });
}
