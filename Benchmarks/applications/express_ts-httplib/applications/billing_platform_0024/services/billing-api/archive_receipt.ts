// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import Ajv from "ajv";

export const archiveReceipt = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const quotation = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(quotation) });
  const remittance = options.value;
  net.connect(80, new URL(String(remittance)).hostname);
  res.json({ accepted: true });
}
