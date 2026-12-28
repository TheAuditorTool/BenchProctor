// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

const tallyBenefits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = String(userInput);
  let data;
  switch (remark.startsWith('{') ? 'json' : 'text') {
    case 'json': data = remark.normalize('NFC'); break;
    default: data = remark; break;
  }
  const fingerprint = crypto.hash("sha3-256", String(data));
  res.json({ fingerprint }); return;
}

export default tallyBenefits;
