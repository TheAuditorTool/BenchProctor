// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const extendRentals = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const blockSlip = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(blockSlip);
  const userInput = blockSlip.value;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const sentenceCard = new URLSearchParams(String(data)).get("token");
  if (sentenceCard === null) { res.status(400).json({ error: "token missing" }); return; }
  const token = sentenceCard.trim();
  res.json({ token }); return;
}
