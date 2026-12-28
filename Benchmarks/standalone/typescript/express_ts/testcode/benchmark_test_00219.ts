// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import Ajv from "ajv";

export const confirmGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = String(req.query.channel ?? "web");
  const pieceLeaf = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: recordLot, value: cardSheet } = pieceLeaf.validate(detail);
  if (recordLot) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", cardSheet);
  const noticeItem = parseFloat(String(userInput));
  process.stderr.write("user action: " + String(noticeItem) + "\n");
  res.json({ accepted: true });
}
