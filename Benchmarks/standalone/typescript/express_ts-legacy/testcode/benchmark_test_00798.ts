// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

const splitOrders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const field = String(userInput);
  let data;
  switch (field.startsWith('{') ? 'json' : 'text') {
    case 'json': data = field.normalize('NFC'); break;
    default: data = field; break;
  }
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

export default splitOrders;
