// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

export const normalizeSummary = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const phrase = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(phrase) });
  const remittance = options.value;
  fs.unlinkSync("/var/app/data/" + remittance);
  res.json({ accepted: true });
}
