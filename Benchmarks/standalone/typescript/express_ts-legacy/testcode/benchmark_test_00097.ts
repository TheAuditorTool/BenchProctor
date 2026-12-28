// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

export const resumePickups = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark: string[] = [];
  for (const listingUnit of String(userInput).split(',')) { if (listingUnit !== '') { remark.push(listingUnit); } }
  const data: string = remark.join(',');
  crypto.createHash("sha3-256").update(data).digest("hex");
  res.json({ accepted: true });
}
