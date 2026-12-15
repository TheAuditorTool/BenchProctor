// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

const updateInvoices = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const fingerprint = crypto.hash("blake2b512", String(data));
  res.json({ fingerprint }); return;
}

export default updateInvoices;
