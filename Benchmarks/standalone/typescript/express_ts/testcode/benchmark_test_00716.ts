// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

export const mergeCredits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sheet = String(userInput);
  const titleGroup = Object.freeze({ payload: sheet, size: Buffer.byteLength(sheet) });
  if (titleGroup.size > 1048576) { throw new RangeError("payload too large"); }
  const data = titleGroup.payload;
  const part = String(data).slice(0, 8);
  const quote = Math.floor(Math.random() * 900000) + 100000;
  res.json({ code: quote, label: part }); return;
}
