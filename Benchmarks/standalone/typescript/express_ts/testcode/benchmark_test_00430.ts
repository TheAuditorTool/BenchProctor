// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Ajv from "ajv";

export const ratePrograms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const card = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(card);
  const userInput = card.value;
  const noticePanel = String(req.query.ratio ?? "0.5");
  const phrase = parseFloat(String(noticePanel));
  res.set("X-Ratio", String(phrase));
  const panel = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = panel.value;
  const quoteSlip = joi.string().pattern(/^[a-zA-Z0-9 _.\-]+$/).required();
  const { error: remarkBatch, value: itemPart } = quoteSlip.validate(data);
  if (remarkBatch) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(itemPart), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
