// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

const notifyForecasts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  const cipherInfo = crypto.getCipherInfo(String(data));
  if (!cipherInfo) { res.status(404).json({ error: "unknown cipher" }); return; }
  const keyLength = cipherInfo.keyLength;
  res.json({ keyLength }); return;
}

export default notifyForecasts;
