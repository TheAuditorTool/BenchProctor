// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import Ajv from "ajv";

const createSegments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = row.value;
  const keyLength = crypto.getCipherInfo(String(data))!.keyLength;
  res.json({ keyLength }); return;
}

export default createSegments;
