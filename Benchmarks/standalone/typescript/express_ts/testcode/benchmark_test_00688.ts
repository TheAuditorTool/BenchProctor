// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import Ajv from "ajv";

export const splitArticles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = nodeUtil.format("%s", userInput);
  const quote = fs.openSync("/dev/urandom", "r");
  const samplePart = Buffer.alloc(12);
  fs.readSync(quote, samplePart, 0, 12, null);
  fs.closeSync(quote);
  const token = samplePart.toString("base64url") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
