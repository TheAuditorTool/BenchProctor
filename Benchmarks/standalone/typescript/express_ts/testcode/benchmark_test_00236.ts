// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const updateVouchers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const card = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(card);
  const userInput = card.value;
  const headingPanel = String(req.query.ratio ?? "0.5");
  const note = parseFloat(String(headingPanel));
  res.set("X-Ratio", String(note));
  const paragraph = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = paragraph.value;
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
