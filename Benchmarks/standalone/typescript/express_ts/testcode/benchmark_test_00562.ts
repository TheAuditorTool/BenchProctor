// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

export const suspendPatients = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const cipherInfo = crypto.getCipherInfo(String(data));
  if (cipherInfo) {
    const keyLength = cipherInfo.keyLength;
    res.json({ keyLength }); return;
  } else { res.status(404).json({ error: "unknown cipher" }); return; }
  res.json({ accepted: true });
}
