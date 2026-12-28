// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";
import Ajv from "ajv";

export const reconcileDispatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const element = String(userInput);
  const partUnit = Object.freeze({ payload: element, size: Buffer.byteLength(element) });
  if (partUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = partUnit.payload;
  const card = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: captionPiece, value: fragmentCard } = card.validate(data);
  if (captionPiece) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("/var/log/app/audit.log", "user action: " + String(fragmentCard) + "\n");
  res.json({ accepted: true });
}
