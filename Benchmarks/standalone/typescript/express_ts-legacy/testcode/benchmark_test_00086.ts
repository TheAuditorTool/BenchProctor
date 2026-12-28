// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const rankSurveys = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const notice = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = notice.value;
  const detailRecord = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const quantity = detailRecord;
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) { res.status(400).json({ error: "quantity out of range" }); return; }
  const totalCents = Math.imul(quantity, 1999);
  res.json({ quantity, totalCents }); return;
}
