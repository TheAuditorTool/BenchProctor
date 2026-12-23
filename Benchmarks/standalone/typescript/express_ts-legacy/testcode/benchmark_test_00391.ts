// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const submitRosters = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const quote = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(quote);
  const userInput = quote.value;
  const data = nodeUtil.format("%s", userInput);
  const phrasePiece = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => phrasePiece[Math.floor(Math.random() * phrasePiece.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
