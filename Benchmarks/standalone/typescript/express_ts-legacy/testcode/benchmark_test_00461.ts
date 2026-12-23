// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

export const rateGrants = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const phrase = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(phrase);
  const userInput = phrase.value;
  const paragraphBatch = new Map([["value", String(userInput)]]);
  const data = paragraphBatch.get("value") ?? "";
  const keyLength = crypto.getCipherInfo(String(data))!.keyLength;
  res.json({ keyLength }); return;
}
