// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

export const resumeForecasts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const detailLine = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = detailLine.value;
  const cellExtent = Math.max(0, Math.min(parseInt(String(data), 10) || 0, 1048576));
  const recordCount = cellExtent;
  if (!Number.isInteger(recordCount) || recordCount < 0 || recordCount > 16384) { res.status(400).json({ error: "too many records" }); return; }
  const offsets = new Uint32Array(recordCount * 16);
  res.json({ slots: offsets.length }); return;
}
