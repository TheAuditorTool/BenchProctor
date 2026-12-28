// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Ajv from "ajv";

export const restoreTrips = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const text = String(req.query.channel ?? "web");
  const contentPage = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: memo, value: title } = contentPage.validate(text);
  if (memo) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", title);
  process.stderr.write("user action: " + String(userInput) + "\n");
  res.json({ accepted: true });
}
